"use client";

import { useEffect, useRef } from "react";

// Adegan pemasangan terminal di tiang kapal, digerakkan oleh posisi gulir.
// Versi utamanya 3D (mastScene3d.js) dan dimuat menyusul setelah halaman tampil.
// Ilustrasi SVG di bawah menjadi cadangan: tampil sebelum 3D siap, saat WebGL
// tidak tersedia, dan sebagai gambar diam untuk pengunjung yang memilih
// gerakan minimal atau mematikan JavaScript.

// Puncak tiang dalam koordinat gambar.
const MAST = { x: 1200, y: 225 };

// Bingkai akhir memuat seluruh kapal. Nilainya sama dengan viewBox bawaan di bawah.
const WIDE = { height: 1000, x: -180, y: -120 };

// Jendela kabin pada dua dek bawah. Anjungan digambar sebagai satu pita kaca.
const CABINS = [
  ...[1124, 1146, 1168, 1190, 1212, 1234, 1256, 1278, 1300].map((x) => ({ x, y: 438 })),
  ...[1106, 1128, 1150, 1172, 1194, 1216, 1238, 1260, 1282, 1304, 1326].map((x) => ({ x, y: 516 })),
];

// Waktu peredaman gulir dalam milidetik. Makin besar, makin lembut mengikuti gulir.
const DAMPING = 170;

// Rangkaian satelit, dari yang terdekat. Sinyal terhubung ke satelit pertama.
const SATELLITES = [
  { x: 846, y: 42, scale: 0.36, opacity: 1 },
  { x: 1010, y: -28, scale: 0.21, opacity: 0.85 },
  { x: 1112, y: -62, scale: 0.13, opacity: 0.7 },
];
const LINK = `M${MAST.x} 204 L${SATELLITES[0].x + 4} ${SATELLITES[0].y + 6}`;

// Baris sel pada panel surya. Panel digambar miring, jadi tiap garis bergeser.
const CELLS = Array.from({ length: 11 }, (_, i) => {
  const v = (i + 1) / 12;
  return `M${-83 - 116 * v} ${-12 - 378 * v}L${27 - 120 * v} ${-24 - 354 * v}`;
}).join("");

const clamp = (v) => Math.min(1, Math.max(0, v));
const span = (p, from, to) => clamp((p - from) / (to - from));
// Kecepatan dan percepatan nol di kedua ujung, jadi tidak ada sentakan di awal atau akhir.
const ease = (v) => v * v * v * (v * (v * 6 - 15) + 10);
const mix = (a, b, v) => a + (b - a) * v;

function frame(p, width, height) {
  const ratio = width / height;
  const portrait = ratio < 1;
  const zoom = ease(span(p, 0.26, 0.84));

  const startH = portrait ? 250 / ratio : 360;
  const endH = portrait ? 1130 / ratio : Math.max(WIDE.height, 1500 / ratio);
  const endW = endH * ratio;

  // Posisi puncak tiang di layar, sebagai pecahan lebar dan tinggi.
  const end = portrait
    ? { x: (MAST.x - 420) / endW, y: 0.56 - (700 - MAST.y) / endH }
    : { x: 1 - (1570 - MAST.x) / endW, y: 0.82 - (700 - MAST.y) / endH };
  const start = portrait ? { x: 0.5, y: 0.42 } : { x: 0.68, y: 0.54 };

  // Tinggi bingkai dicampur secara geometris supaya laju zoom terasa rata.
  const h = startH * Math.pow(endH / startH, zoom);
  const w = h * ratio;
  return {
    x: MAST.x - mix(start.x, end.x, zoom) * w,
    y: MAST.y - mix(start.y, end.y, zoom) * h,
    w,
    h,
  };
}

function Satellite({ x, y, scale, opacity }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <path d="M-83 -12L27 -24L-93 -378L-199 -390Z" fill="url(#ms-solar)" />
      <path d={CELLS} stroke="#C9D4F7" strokeOpacity="0.75" strokeWidth="2" />
      <path d="M-28 -18L-146 -384" stroke="#E3E9FB" strokeWidth="3" />
      <path d="M-83 -12L27 -24L-93 -378L-199 -390Z" stroke="#C9D4F7" strokeOpacity="0.6" strokeWidth="2.5" fill="none" />
      <path d="M-96 14L-74 -10L34 -22L104 -30L112 -20L20 14L-88 24Z" fill="url(#ms-bus)" />
      <path d="M-96 14L20 6L112 -20L108 -10L20 22L-88 30Z" fill="#46536E" />
      <path d="M-62 -4L-14 -9L-26 5L-76 9ZM-2 -10L38 -15L30 0L-14 4Z" fill="#17233C" />
      <path d="M-58 -12V-24H-40V-14M-12 -18V-30H6V-20" fill="#93A2BC" />
      <circle cx="104" cy="-30" r="8" fill="#2A3650" />
    </g>
  );
}

export default function MastScene({ title, steps, alt }) {
  const root = useRef(null);
  const svg = useRef(null);
  const terminal = useRef(null);
  const glow = useRef(null);
  const signal = useRef(null);
  const beam = useRef(null);
  const fleet = useRef(null);
  const lights = useRef(null);
  const items = useRef([]);
  const canvas = useRef(null);

  useEffect(() => {
    const el = root.current;
    // Layar sangat pendek, misalnya ponsel mendatar, juga memakai tampilan diam.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 480px), (max-width: 700px) and (max-height: 580px)");
    let request = 0;
    let last = 0;
    let current = null;
    let scene = null;
    let visible = false;
    let near = false;
    let loading = false;
    let gone = false;

    const target = () => {
      const stage = svg.current.parentElement;
      const box = el.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(stage).top) || 0;
      return clamp((top - box.top) / Math.max(1, box.height - stage.offsetHeight));
    };

    const caption = (p) => {
      const active = p < 0.36 ? 0 : p < 0.74 ? 1 : 2;
      items.current.forEach((item, i) => item.classList.toggle("is-active", i === active));
    };

    const draw = (p) => {
      caption(p);
      if (scene) {
        scene.render(p, performance.now() / 1000);
        return;
      }
      const { clientWidth, clientHeight } = svg.current.parentElement;
      const f = frame(p, clientWidth, clientHeight);
      svg.current.setAttribute("viewBox", `${f.x} ${f.y} ${f.w} ${f.h}`);

      const drop = ease(span(p, 0, 0.36));
      terminal.current.setAttribute(
        "transform",
        `translate(0 ${mix(-104, 0, drop)}) rotate(${mix(-3.5, 0, drop)} ${MAST.x} ${MAST.y})`
      );

      // Cahaya lembut di dudukan, naik lalu mereda ketika terminal terpasang.
      glow.current.style.opacity = Math.sin(span(p, 0.26, 0.5) * Math.PI) * 0.7;
      signal.current.style.opacity = ease(span(p, 0.52, 0.72));
      fleet.current.setAttribute("transform", `translate(${mix(-70, 0, ease(span(p, 0.4, 0.74)))} 0)`);
      beam.current.style.strokeDashoffset = 1 - ease(span(p, 0.66, 0.9));
      lights.current.style.opacity = ease(span(p, 0.74, 0.96));
    };

    // Gambar mengejar posisi gulir secara bertahap. Versi SVG berhenti setelah
    // sampai. Versi 3D terus bergerak pelan selama terlihat di layar.
    const tick = (now) => {
      const goal = target();
      const elapsed = Math.min(64, now - last);
      last = now;
      current += (goal - current) * (1 - Math.exp(-elapsed / DAMPING));
      if (Math.abs(goal - current) < 0.0004) current = goal;
      draw(current);
      const rest = scene ? !visible : current === goal;
      request = rest ? 0 : requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (request || (scene && !visible)) return;
      last = performance.now();
      request = requestAnimationFrame(tick);
    };

    const redraw = () => {
      const stage = svg.current.parentElement;
      // Di ponsel teks berada di bawah, jadi adegan dibingkai di ruang di atasnya.
      const free = stage.querySelector(".ms-copy").offsetTop;
      stage.style.setProperty("--ms-free", `${free}px`);
      scene?.resize(stage.clientWidth, stage.clientHeight, free);
      current = target();
      draw(current);
    };

    const stop = () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", redraw);
      if (request) cancelAnimationFrame(request);
      request = 0;
    };

    const dropScene = () => {
      loading = false;
      el.classList.remove("is-3d");
      scene?.dispose();
      scene = null;
    };

    const loadScene = async () => {
      if (!near || loading || scene || reduce.matches) return;
      loading = true;
      try {
        const { createMastScene } = await import("./mastScene3d");
        if (gone || reduce.matches || scene) return;
        scene = createMastScene(canvas.current);
        redraw();
        el.classList.add("is-3d");
        schedule();
      } catch {
        // WebGL tidak tersedia. Ilustrasi SVG tetap dipakai.
        dropScene();
      }
    };

    // Modul 3D baru diunduh saat adegan ini tinggal beberapa layar lagi.
    const approach = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near = true;
        approach.disconnect();
        loadScene();
      },
      { rootMargin: "200% 0px" }
    );

    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && el.classList.contains("is-live")) schedule();
    });

    const lost = (event) => {
      event.preventDefault();
      dropScene();
      redraw();
    };

    const apply = () => {
      stop();
      el.classList.toggle("is-live", !reduce.matches);
      if (reduce.matches) {
        dropScene();
        svg.current.setAttribute("viewBox", `${WIDE.x} ${WIDE.y} 1750 ${WIDE.height}`);
        terminal.current.removeAttribute("transform");
        glow.current.style.opacity = 0;
        signal.current.style.opacity = 1;
        fleet.current.removeAttribute("transform");
        beam.current.style.strokeDashoffset = 0;
        lights.current.style.opacity = 1;
        return;
      }
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", redraw);
      redraw();
      loadScene();
      // Tinggi teks bisa berubah setelah font selesai dimuat.
      document.fonts?.ready.then(() => {
        if (!gone && !reduce.matches) redraw();
      });
    };

    const node = canvas.current;
    node.addEventListener("webglcontextlost", lost);
    watcher.observe(el);
    approach.observe(el);
    apply();
    reduce.addEventListener("change", apply);
    return () => {
      gone = true;
      reduce.removeEventListener("change", apply);
      node.removeEventListener("webglcontextlost", lost);
      watcher.disconnect();
      approach.disconnect();
      stop();
      dropScene();
    };
  }, []);

  return (
    <section className="ms" id="on-the-mast" ref={root}>
      <div className="ms-stage">
        <svg
          ref={svg}
          className="ms-art"
          viewBox={`${WIDE.x} ${WIDE.y} 1750 ${WIDE.height}`}
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label={alt}
        >
          <defs>
            <linearGradient id="ms-hull" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#24375C" />
              <stop offset="1" stopColor="#0B1426" />
            </linearGradient>
            <linearGradient id="ms-deck" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#8E9DB8" />
              <stop offset="0.35" stopColor="#D5DDEA" />
              <stop offset="1" stopColor="#F1F4F9" />
            </linearGradient>
            <linearGradient id="ms-pole" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#7F8EA9" />
              <stop offset="0.45" stopColor="#EEF2F8" />
              <stop offset="1" stopColor="#8595B1" />
            </linearGradient>
            <linearGradient id="ms-glass" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0E1A30" />
              <stop offset="1" stopColor="#33507F" />
            </linearGradient>
            <linearGradient id="ms-sea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#24457F" />
              <stop offset="0.35" stopColor="#122650" />
              <stop offset="1" stopColor="#0B1A3A" />
            </linearGradient>
            <linearGradient id="ms-beam" gradientUnits="userSpaceOnUse" x1={MAST.x} y1="204" x2={SATELLITES[0].x} y2={SATELLITES[0].y}>
              <stop offset="0" stopColor="#5FC4A5" />
              <stop offset="1" stopColor="#5FC4A5" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id="ms-solar" x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0" stopColor="#3345B8" />
              <stop offset="0.55" stopColor="#4F62DA" />
              <stop offset="1" stopColor="#2A3798" />
            </linearGradient>
            <linearGradient id="ms-bus" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#93A2BC" />
              <stop offset="1" stopColor="#EEF2F8" />
            </linearGradient>
            <radialGradient id="ms-horizon">
              <stop offset="0" stopColor="#9DB9EA" stopOpacity="0.55" />
              <stop offset="1" stopColor="#9DB9EA" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ms-glow">
              <stop offset="0" stopColor="#8FE3C8" stopOpacity="0.9" />
              <stop offset="1" stopColor="#5FC4A5" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ms-warm">
              <stop offset="0" stopColor="#FFDFA3" stopOpacity="0.4" />
              <stop offset="1" stopColor="#FFDFA3" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Cahaya cakrawala dan bintang */}
          <ellipse cx="980" cy="700" rx="1500" ry="330" fill="url(#ms-horizon)" />
          <g fill="#D5DEF5" opacity="0.5">
            {[[610, 40], [700, 210], [900, 120], [980, -70], [1080, 60], [1330, -40], [1420, 110], [1500, 20], [1240, -90]].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="1.1" />
            ))}
          </g>

          {/* Satelit dan sinyal */}
          <g ref={signal}>
            <path
              ref={beam}
              d={LINK}
              pathLength="1"
              stroke="url(#ms-beam)"
              strokeWidth="2.6"
              strokeDasharray="1"
              strokeDashoffset="0"
              fill="none"
            />
            <g ref={fleet}>
              {SATELLITES.map((sat) => (
                <Satellite key={sat.x} {...sat} />
              ))}
            </g>
          </g>

          {/* Laut */}
          <rect x="-4000" y="690" width="10000" height="4000" fill="url(#ms-sea)" />

          {/* Peralatan dek kerja */}
          <g stroke="#93A2BC" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M548 606L562 486H604L620 606" strokeWidth="6" />
            <path d="M553 560H614" strokeWidth="3" />
            <path d="M944 606V516L1052 482" strokeWidth="7" />
            <path d="M944 556L1010 496M1052 482V520" strokeWidth="2.5" />
          </g>
          <path d="M660 606V572Q660 566 666 566H776Q782 566 782 572V606ZM806 606V584Q806 578 812 578H892Q898 578 898 584V606Z" fill="#4B5F86" />

          {/* Bangunan atas */}
          <path d="M1088 574V492Q1088 486 1094 486H1344Q1350 486 1352 492L1362 574Z" fill="url(#ms-deck)" />
          <path d="M1106 486V416Q1106 410 1112 410H1322Q1328 410 1330 416L1340 486Z" fill="url(#ms-deck)" />
          <path d="M1124 410L1132 352Q1133 346 1139 346H1300Q1306 346 1308 352L1326 410Z" fill="url(#ms-deck)" />
          <path d="M1096 487H1350M1110 411H1338" stroke="#0B1426" strokeOpacity="0.22" strokeWidth="5" />
          <path d="M1133 361H1312L1322 392H1129Z" fill="url(#ms-glass)" />
          <g fill="#2C4470">
            {CABINS.map((w) => (
              <rect key={`${w.x}-${w.y}`} x={w.x} y={w.y} width="10" height="13" rx="3" />
            ))}
          </g>

          {/* Lampu kapal */}
          <g ref={lights}>
            <ellipse cx="1220" cy="450" rx="230" ry="150" fill="url(#ms-warm)" />
            <path d="M1133 361H1312L1322 392H1129Z" fill="#FFE2A8" opacity="0.88" />
            <g fill="#FFDC9A">
              {CABINS.map((w) => (
                <rect key={`${w.x}-${w.y}`} x={w.x} y={w.y} width="10" height="13" rx="3" />
              ))}
            </g>
            <g fill="#FFDFA3" opacity="0.2">
              <ellipse cx="1220" cy="752" rx="150" ry="3" />
              <ellipse cx="1206" cy="772" rx="104" ry="2.5" />
              <ellipse cx="1230" cy="796" rx="66" ry="2" />
            </g>
          </g>
          <path d="M1162 360V393M1192 360V393M1222 360V393M1252 360V393M1282 360V393" stroke="#C3CEDF" strokeWidth="2.5" />

          {/* Pagar dek */}
          <g stroke="#B9C5D8" strokeWidth="1.4" fill="none">
            <path d="M1136 334H1304M1136 340H1304" />
            <path d="M1136 334V347M1164 334V347M1248 334V347M1276 334V347M1304 334V347" />
          </g>

          {/* Tiang kapal */}
          <path d="M1181 347L1195 268M1219 347L1205 268" stroke="#9AA9C3" strokeWidth="2.6" />
          <path d="M1185 326H1215M1188 306H1212M1191 288H1209" stroke="#9AA9C3" strokeWidth="1.6" />
          <rect x="1195.5" y="231" width="9" height="116" fill="url(#ms-pole)" />
          <rect x="1164" y="272" width="72" height="3" rx="1.5" fill="#B9C5D8" />
          <path d="M1170 272V250M1230 272V240" stroke="#B9C5D8" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M1165.5 250a4.5 4.5 0 0 1 9 0V255H1165.5Z" fill="#E3E9F3" />
          <path d="M1176 231L1196 247M1224 231L1204 247" stroke="#8595B1" strokeWidth="2" />
          <rect x="1160" y="226.4" width="80" height="4.6" rx="1.4" fill="url(#ms-pole)" />

          <ellipse ref={glow} cx={MAST.x} cy="226" rx="96" ry="30" fill="url(#ms-glow)" opacity="0" />

          {/* Terminal */}
          <g ref={terminal}>
            <image href="/home/terminal.webp" x="1146" y="202" width="130" height="25.5" />
          </g>

          {/* Lambung */}
          <path
            d="M492 606H1058Q1070 606 1075 596L1082 582Q1087 572 1098 572H1350Q1424 566 1508 534Q1476 640 1430 730H556Q506 690 492 606Z"
            fill="url(#ms-hull)"
          />
          <path
            d="M494 618H1060Q1076 618 1082 606L1088 594Q1093 584 1104 584H1352Q1424 578 1500 552"
            stroke="#5FC4A5"
            strokeWidth="3"
            fill="none"
          />

          {/* Permukaan laut di depan lambung */}
          <path
            d="M-4000 712H440Q500 706 560 711T700 711T840 711T980 711T1120 711T1260 711T1400 711Q1450 706 1520 712H6000V4700H-4000Z"
            fill="#122650"
          />
          <path d="M-4000 712H440Q500 706 560 711T700 711T840 711T980 711T1120 711T1260 711T1400 711Q1450 706 1520 712H6000" stroke="#6E8FCC" strokeOpacity="0.35" strokeWidth="1.5" fill="none" />
          <g stroke="#6E8FCC" strokeOpacity="0.16" strokeWidth="2" strokeLinecap="round">
            <path d="M260 748H520M700 764H1040M1330 750H1610M420 802H640M900 822H1180M-60 780H120M1420 806H1560" />
          </g>
        </svg>
        <canvas ref={canvas} className="ms-canvas" aria-hidden="true" />

        <div className="ms-copy">
          <h2>{title}</h2>
          <ol>
            {steps.map((step, i) => (
              <li
                key={step.title}
                ref={(node) => {
                  items.current[i] = node;
                }}
              >
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
