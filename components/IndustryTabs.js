"use client";

import Link from "next/link";
import { useRef, useState } from "react";

// items sudah berisi src gambar dan href final, dibentuk di components/pages/Home.js.
// Seluruh panel tetap dirender di HTML supaya isinya terbaca mesin pencari.
export default function IndustryTabs({ items, label }) {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);

  const onKeyDown = (e) => {
    const last = items.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <>
      <div className="hm-tabs" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {items.map((item, i) => (
          <button
            key={item.name}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`industry-tab-${i}`}
            aria-controls={`industry-panel-${i}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            className="hm-tab"
            onClick={() => setActive(i)}
          >
            {item.name}
          </button>
        ))}
      </div>

      {items.map((item, i) => (
        <div
          key={item.name}
          role="tabpanel"
          id={`industry-panel-${i}`}
          aria-labelledby={`industry-tab-${i}`}
          hidden={i !== active}
          className="hm-panel"
        >
          <img src={item.src} alt={item.alt} loading="lazy" />
          <div>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <Link href={item.href} className="hm-link">
              {item.link}
            </Link>
          </div>
        </div>
      ))}
    </>
  );
}
