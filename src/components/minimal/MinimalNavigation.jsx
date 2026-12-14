"use client";

import {
  createContext,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { MINIMAL_ROUTES } from "@/lib/site-chrome";
import { usePathname, useRouter } from "next/navigation";
import { prepareScene } from "./engine/scene.mjs";
import { createTextGhost } from "./engine/text-ghost.mjs";
import MinimalAppBar from "./MinimalAppBar";
import { MinimalWorkProvider } from "./MinimalWorkContext";
import { MinimalSettingsProvider } from "./MinimalSettingsSlot";
import "./minimal.css";

/** @typedef {{
 * home: import("react").RefObject<{index: number, scroll: Record<string, number>, returnIdentity?: string}>,
 * mountPage: (page: HTMLElement) => (() => void),
 * takeReturnIdentity: () => (string | undefined),
 * begin: (href: string, identity?: string, direction?: string) => boolean,
 * cancel: () => boolean
 * }} NavigationApi */
const Context = createContext(/** @type {NavigationApi | null} */ (null));
const ROUTES = new Set(MINIMAL_ROUTES);

// Persistent across route changes; home scroll positions never enter storage.
export function MinimalNavigation({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const layer = useRef(null);
  const engine = useRef(null);
  const committedPage = useRef(null);
  const home = useRef({ index: 0, scroll: {} });
  const [waiting, setWaiting] = useState(false);
  const api = useMemo(
    () => ({
      home,
      mountPage(page) {
        committedPage.current = page;
        page.dataset.ghostPath = location.pathname;
        if (document.documentElement.hasAttribute("data-text-flight")) {
          page.querySelectorAll(".animate-enter").forEach((element) => element.classList.remove("animate-enter"));
        }
        prepareScene(page);
        engine.current?.arrive(page);
        return () => { if (committedPage.current === page) committedPage.current = null; };
      },
      takeReturnIdentity() {
        const identity = home.current.returnIdentity;
        home.current.returnIdentity = undefined;
        return identity;
      },
      begin(href, identity, direction = "forward") {
        const returning =
          direction === "back" && new URL(href, location.href).pathname === "/" && !new URL(href, location.href).hash;
        const source = returning
          ? [...document.querySelectorAll("[data-ghost-page]")].find(
              (page) =>
                page.getClientRects().length && !page.closest("[hidden]"),
            )
          : null;
        home.current.returnIdentity = returning
          ? (identity ?? source?.dataset.ghostId)
          : undefined;
        return engine.current?.begin(href, identity, direction) ?? false;
      },
      cancel() {
        home.current.returnIdentity = undefined;
        return engine.current?.begin(location.href);
      },
    }),
    [],
  );
  useLayoutEffect(() => {
    engine.current = createTextGhost({
      layer: layer.current,
      navigate: (href) => router.push(href, { scroll: false }),
      accepts: (path) => ROUTES.has(path),
      historyIdentity(path, source) {
        const identities = { "/portfolio": "portfolio", "/agentux": "agentux", "/yamdrive": "yamdrive", "/trade-lab": "tradelab" };
        const identity = path === "/" ? source.dataset.ghostId : identities[path];
        if (path === "/") home.current.returnIdentity = identity;
        return identity;
      },
      publish(state) {
        setWaiting(state.phase === "waiting");
        const active = state.phase !== "idle" && state.phase !== "canceled";
        document.documentElement.toggleAttribute("data-text-flight", active);
        layer.current.dataset.phase = state.phase;
        layer.current.dataset.motion = state.motion ?? "";
        layer.current.dataset.reason = state.message;
        layer.current.dataset.history = state.history;
        layer.current.dataset.landing = JSON.stringify(state.lastLanding);
      },
    });
    if (new URLSearchParams(location.search).get("transition-study") === "slow") engine.current.mode("slow");
    if (committedPage.current) engine.current.arrive(committedPage.current);
    return () => {
      engine.current.destroy();
      engine.current = null;
      document.documentElement.removeAttribute("data-text-flight");
    };
  }, [router]);
  /* On the portfolio, "/" is the minimal home, a sideways panorama that owns
     the viewport, so this effect marked <html data-minimal-home> there and
     minimal.css turned page scroll off. Here "/" is the Playground index, an
     ordinary page, and no page is a panorama, so nothing sets the mark. */
  useLayoutEffect(() => {
    if (!ROUTES.has(pathname)) engine.current?.cancel("ordinary route");
  }, [pathname]);
  return (
    <MinimalWorkProvider>
    <MinimalSettingsProvider>
    <Context value={api}>
      {children}
      <MinimalAppBar />
      {waiting && (
        <div className="minimal-route-wait" role="status">
          Opening project…{" "}
          <button
            type="button"
            onClick={() => engine.current?.begin(location.href)}
          >
            Keep reading
          </button>
        </div>
      )}
      <div
        ref={layer}
        className="minimal-ghost-layer"
        aria-hidden="true"
        data-minimal-ghost-layer
      />
    </Context>
    </MinimalSettingsProvider>
    </MinimalWorkProvider>
  );
}

export function useMinimalNavigation() {
  return useContext(Context);
}

/** @param {{href: string, identity?: string, direction?: string, children: import('react').ReactNode, [key: string]: any}} props */
export function MinimalLink({
  href,
  identity,
  direction = "forward",
  children,
  ...props
}) {
  const navigation = useMinimalNavigation();
  return (
    <Link
      href={href}
      {...props}
      onNavigate={(event) => {
        if (navigation?.begin(href, identity, direction))
          event.preventDefault();
      }}
    >
      {children}
    </Link>
  );
}
