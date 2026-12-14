"use client";

import type { ReactNode } from "react";
import VisitorPathModal, { VISITOR_PATH_DEMO_EVENT } from "./VisitorPathModal";

export default function VisitorPathDemo({ children, className }: { children: ReactNode; className: string }) {
  return (
    <>
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event(VISITOR_PATH_DEMO_EVENT))}
        className={className}
        aria-haspopup="dialog"
      >
        {children}
      </button>
      <VisitorPathModal demo />
    </>
  );
}
