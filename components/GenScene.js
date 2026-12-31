"use client";

import { useEffect, useRef } from "react";

// Perbandingan dua generasi terminal, digerakkan oleh posisi gulir.
// Modelnya 3D (genScene3d.js) dan dimuat menyusul. Tanpa WebGL yang tampil adalah
// gambar diam, dan tanpa JavaScript atau saat gerakan minimal dipilih, tabelnya
// langsung tampil lengkap.
const DAMPING = 150;

export default function GenScene({ title, before, beforeNote, after, afterNote, alt, specs, note }) {
  const root = useRef(null);
  const canvas = useRef(null);
  const rows = useRef([]);

  useEffect(() => {
    const el = root.current;
    const node = canvas.current;
    const stage = node.parentElement;
    // Layar sangat pendek, misalnya ponsel mendatar, juga memakai tampilan diam.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 480px), (max-width: 700px) and (max-height: 580px)");
    let request = 0;
    let last = 0;
    let current = 0;
    let scene = null;
    let gone = false;

    const target = () => {
      const box = el.getBoundingClientRect();
      const offset = parseFloat(getComputedStyle(stage).top) || 0;
      const distance = box.height - stage.offsetHeight;
      return distance > 0 ? Math.min(1, Math.max(0, (offset - box.top) / distance)) : 0;
    };

    const draw = () => {
      // Kepala kolom lebih dulu, lalu satu baris setiap beberapa persen gulir.
      rows.current.forEach((row, i) => row.classList.toggle("is-changed", current > 0.3 + i * 0.075));
      scene?.render(current);
    };

    const tick = (now) => {
      const goal = target();
      current += (goal - current) * (1 - Math.exp(-Math.min(64, now - last) / DAMPING));
      last = now;
      if (Math.abs(goal - current) < 0.0004) current = goal;
      draw();
      request = current === goal ? 0 : requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (request) return;
      last = performance.now();
      request = requestAnimationFrame(tick);
    };

    const redraw = () => {
      if (scene && node.clientWidth && node.clientHeight) scene.resize(node.clientWidth, node.clientHeight);
      current = target();
      draw();
    };

    // Tinggi tabel ikut menentukan ruang kanvas, misalnya setelah font selesai dimuat.
    const sizes = new ResizeObserver(redraw);

    const dropScene = () => {
      el.classList.remove("is-3d");
      scene?.dispose();
      scene = null;
    };

    const loadScene = async () => {
      try {
        const { createGenScene } = await import("./genScene3d");
        if (gone || reduce.matches || scene) return;
        scene = createGenScene(node);
        el.classList.add("is-3d");
        redraw();
      } catch {
        // WebGL tidak tersedia. Gambar diam tetap dipakai.
        dropScene();
      }
    };

    const stop = () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", redraw);
      sizes.disconnect();
      if (request) cancelAnimationFrame(request);
      request = 0;
    };

    const apply = () => {
      stop();
      el.classList.toggle("is-live", !reduce.matches);
      if (reduce.matches) {
        dropScene();
        return;
      }
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", redraw);
      sizes.observe(node);
      redraw();
      loadScene();
    };

    const lost = (event) => {
      event.preventDefault();
      dropScene();
    };

    apply();
    reduce.addEventListener("change", apply);
    node.addEventListener("webglcontextlost", lost);
    return () => {
      gone = true;
      reduce.removeEventListener("change", apply);
      node.removeEventListener("webglcontextlost", lost);
      stop();
      dropScene();
    };
  }, []);

  const row = (i) => (node) => {
    rows.current[i] = node;
  };

  return (
    <section className="gs" ref={root} aria-label={title}>
      <div className="gs-stage">
        <img className="gs-still" src="/home/kit-generations.webp" alt={alt} width={1200} height={400} loading="lazy" />
        <canvas className="gs-canvas" ref={canvas} role="img" aria-label={alt} />
        <div className="gs-copy">
          <h2>{title}</h2>
          <table className="gs-table">
            <thead>
              <tr ref={row(0)}>
                <td />
                <th scope="col" className="gs-before">
                  {before}
                  <small>{beforeNote}</small>
                </th>
                <th scope="col" className="gs-after">
                  {after}
                  <small>{afterNote}</small>
                </th>
              </tr>
            </thead>
            <tbody>
              {specs.map((spec, i) => (
                <tr key={spec.label} ref={row(i + 1)}>
                  <th scope="row">{spec.label}</th>
                  <td className="gs-before">{spec.before}</td>
                  <td className="gs-after">{spec.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="gs-note">{note}</p>
        </div>
      </div>
    </section>
  );
}
