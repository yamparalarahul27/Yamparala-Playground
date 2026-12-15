/* eslint-disable @next/next/no-img-element -- Local avatar artwork from the design */
import { useRef, useState, type ReactNode } from "react";
import styles from "./embark.module.css";

export function HomeIndicator({ className }: { className: string }) {
  return (
    <div className={className}>
      <div className="absolute bottom-2 left-1/2 h-[5px] w-[139px] -translate-x-1/2 rounded-full bg-black" />
    </div>
  );
}

function useSlide(index: number, change: (next: number) => void) {
  const start = useRef<number | null>(null);
  const dragged = useRef(false);
  return {
    onPointerDown(e: React.PointerEvent) {
      if (e.target instanceof Element) e.target.setPointerCapture(e.pointerId);
      start.current = e.clientX;
      dragged.current = false;
    },
    onPointerCancel() {
      start.current = null;
    },
    onPointerUp(e: React.PointerEvent) {
      if (start.current === null) return;
      const distance = e.clientX - start.current;
      start.current = null;
      if (Math.abs(distance) > 30) {
        dragged.current = true;
        change(Math.max(0, Math.min(2, index - Math.sign(distance))));
      }
    },
    onClickCapture(e: React.MouseEvent) {
      if (dragged.current) {
        e.stopPropagation();
        dragged.current = false;
      }
    },
  };
}

export function Roles({ images }: { images: string[] }) {
  const [selected, select] = useState(1);
  const slide = useSlide(selected, select);
  return (
    <div className={styles.roles} data-carousel {...slide}>
      {["Student", "Tech Professional", "NonTech Newbie"].map((role, i) => (
        <button
          key={role}
          aria-pressed={selected === i}
          onClick={() => select(i)}
          style={{ transform: "translateX(" + (1 - selected) * 182 + "px)" }}
        >
          <img
            data-zoom="off"
            draggable={false}
            width="80"
            height="80"
            src={images[i]}
            alt=""
          />
          {role}
          {i === selected && (
            <img
              data-zoom="off"
              draggable={false}
              width="24"
              height="24"
              src={images[3]}
              alt=""
            />
          )}
        </button>
      ))}
    </div>
  );
}
export const plans = [
  { label: "30 Days", price: "$6.99" },
  { label: "Lifetime", price: "$19.99" },
  { label: "90 Days", price: "$18.99" },
];
export function Plans({
  selected,
  onChange,
}: {
  selected: number;
  onChange: (next: number) => void;
}) {
  const slide = useSlide(selected, onChange);
  return (
    <div className={styles.plans} data-carousel {...slide}>
      {plans.map(({ label, price }, i) => (
        <button
          key={label}
          aria-pressed={i === selected}
          onClick={() => onChange(i)}
          style={{ transform: "translateX(" + (1 - selected) * 140 + "px)" }}
        >
          {i === selected ? (
            <>
              <b>{label}</b>
              <strong>{price}</strong>
              {i === 1 && (
                <>
                  <span>Black Friday Deal! 🥳</span>
                  <small>SAVE 60%</small>
                </>
              )}
            </>
          ) : (
            <>
              <b>{label.split(" ")[0]}</b>
              {i !== 1 && "Days"}
              <span>{price}</span>
            </>
          )}
        </button>
      ))}
    </div>
  );
}

export function Rail({ children }: { children: ReactNode }) {
  const start = useRef(0);
  return (
    <div
      data-carousel
      className={styles.rail}
      onPointerDown={(e) => {
        start.current = e.clientX + e.currentTarget.scrollLeft;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (e.buttons) e.currentTarget.scrollLeft = start.current - e.clientX;
      }}
    >
      {children}
    </div>
  );
}
