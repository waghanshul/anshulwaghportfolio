import { useEffect, useRef } from "react";

// Hero background: "payment rails". Curved lanes drift across the screen and small packets
// (transactions) travel along them; lanes bend away from the cursor. One fragment shader,
// no 3D library. Pauses off-screen, renders a single frame for reduced motion.
const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;   // 0..1, y up
uniform float uMouseOn;
uniform float uLanes;

float hash(float n){ return fract(sin(n)*43758.5453); }

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  vec2 m = vec2(uMouse.x * aspect, uMouse.y);

  vec3 col = vec3(0.0);
  float alpha = 0.0;

  for (float i = 0.0; i < 28.0; i++) {
    if (i >= uLanes) break;
    float fi = i / uLanes;
    float base = 0.08 + fi * 0.92;
    float freq = 1.2 + hash(i) * 1.6;
    float amp = 0.035 + hash(i + 7.0) * 0.05;
    float speed = 0.06 + hash(i + 3.0) * 0.1;
    float y = base + sin(p.x * freq + uTime * speed * 2.0 + i) * amp
                   + sin(p.x * freq * 2.3 - uTime * speed + i * 1.7) * amp * 0.35;

    // bend away from the cursor
    vec2 d = vec2(p.x - m.x, y - m.y);
    float infl = exp(-dot(d, d) * 26.0) * uMouseOn;
    y += sign(d.y + 0.0001) * infl * 0.07;

    float dist = abs(p.y - y);
    float line = smoothstep(0.0028, 0.0, dist) * (0.16 + 0.12 * hash(i + 11.0));
    // packets: short bright dashes moving along the lane
    float lanePos = fract(p.x * (0.6 + hash(i + 5.0)) - uTime * (0.05 + speed) - hash(i) );
    float packet = smoothstep(0.035, 0.0, abs(lanePos - 0.5)) * smoothstep(0.006, 0.0, dist);
    float hot = step(0.72, hash(i + 19.0)); // some lanes carry orange packets
    vec3 pc = mix(vec3(1.0), vec3(1.0, 0.42, 0.18), hot);

    col += vec3(1.0) * line + pc * packet * 1.2;
    alpha += line + packet;
  }
  // soft glow near the cursor
  float g = exp(-distance(p, m) * 5.0) * 0.12 * uMouseOn;
  col += vec3(0.55, 0.62, 1.0) * g; alpha += g;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
}`;
const VERT = `attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }`;

export default function FlowField({ className = "", lanes = 24 }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext("webgl", { premultipliedAlpha: false, antialias: false, alpha: true });
    if (!gl) { canvas.classList.add("no-gl"); return; }
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.classList.add("no-gl"); return; }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    const u = (n) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes"), uTime = u("uTime"), uMouse = u("uMouse"), uMouseOn = u("uMouseOn"), uLanes = u("uLanes");

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = matchMedia("(max-width: 760px)").matches;
    gl.uniform1f(uLanes, mobile ? Math.round(lanes * 0.55) : lanes);

    let w = 0, h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(canvas);

    const mouse = { x: 0.7, y: 0.5, tx: 0.7, ty: 0.5, on: 0, ton: 0 };
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width; mouse.ty = 1 - (e.clientY - r.top) / r.height; mouse.ton = 1;
    };
    const onLeave = () => { mouse.ton = 0; };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    let raf = 0, visible = true, start = performance.now();
    const frame = (now) => {
      mouse.x += (mouse.tx - mouse.x) * 0.08; mouse.y += (mouse.ty - mouse.y) * 0.08; mouse.on += (mouse.ton - mouse.on) * 0.05;
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uMouseOn, mouse.on);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!reduce && visible) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const io = new IntersectionObserver(([en]) => {
      const was = visible; visible = en.isIntersecting && !document.hidden;
      if (visible && !was && !reduce) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    const onVis = () => { const was = visible; visible = !document.hidden; if (visible && !was && !reduce) raf = requestAnimationFrame(frame); };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [lanes]);
  return <canvas ref={ref} className={`flowfield ${className}`} aria-hidden="true" />;
}
