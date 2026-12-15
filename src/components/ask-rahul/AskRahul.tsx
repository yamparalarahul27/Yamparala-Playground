"use client";

import { BOTTOM_DOCK_ROUTES, isMinimalRoute } from "@/lib/site-chrome";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { usePathname } from "next/navigation";
import { MetroArrowUp, MetroArrowLeft, MetroChevronDown, MetroHistory, MetroEdit, MetroClose, MetroChat } from "../minimal/icons/adapters";
import MetroKeyboard from "./MetroKeyboard";
import { ArrowUpIcon } from "@/components/icons/ArrowUp";
import { ArrowLeftIcon } from "@/components/icons/ArrowLeft";
import { CaretDownIcon } from "@/components/icons/CaretDown";
import { ClockCounterClockwiseIcon } from "@/components/icons/ClockCounterClockwise";
import { PencilSimpleIcon } from "@/components/icons/PencilSimple";
import { XIcon } from "@/components/icons/X";
import {
  ASK_QUESTION_MAX_LENGTH,
  getAskAnswer,
  hasServerAnswers,
  suggestedAskIds,
  suggestedAskIdsFor,
  isMoreRequest,
  matchLocalReply,
  toPublicAnswer,
  type AskChipLabel,
} from "../../lib/ask-rahul";
import {
  ASK_RAHUL_FOLD_EVENT,
  ASK_RAHUL_OPEN_EVENT,
  ASK_RAHUL_STATE_EVENT,
  type AskRahulOpenDetail,
  type AskRahulStateDetail,
} from "../../lib/ask-rahul-events";
import type { AskPublicResponse } from "../../lib/ask-rahul-router";
import { uiSound } from "../../lib/ui-sound";
import { askChats, chatTitle, chatUid } from "../../lib/ask-rahul-chats";
import AskAvatar from "./AskAvatar";
import AskHistory from "./AskHistory";
import AskMessages, { type AskMessage } from "./AskMessages";
import AskRahulBar, { type AskBarState } from "./AskRahulBar";
import introStyles from "../landing/LandingIntro.module.css";
import { INTRO, at } from "../../lib/landing-intro";
import { useDockIntro } from "../../lib/use-dock-intro";

/**
 * Ask Rahul: a side panel where a visitor types a question about Rahul and gets
 * one of his written answers back.
 *
 * Not a chatbot. The bank in `lib/ask-rahul.ts` holds every reply; `/api/ask`
 * asks TypeSafe's Jev which entry fits and how sure it is, and this component
 * renders the result as answer, closest match, "not written yet" with the
 * email, or off topic. Chips (suggested questions, alternatives) resolve here
 * from the same bank without a network call.
 *
 * Mounted once in the root layout, after Settings. Any page can open it with
 * `openAskRahul()` from `lib/ask-rahul-events.ts`.
 * On phones the trigger stays at bottom centre on every route (5 November
 * 2026). Global CSS reserves safe-area space and hides it for modal viewers.
 * On desktop the trigger sits left of the Settings gear because the bottom corners were
 * taken when it was placed (Mello's dock on the left, archived since November
 * 2026; the videos bar on the right). On the landing it is part of the dock at
 * the bottom centre instead (3 November 2026): this pill on phones, the bar's
 * minimised button from `sm`, just left of the role, theme and settings
 * controls. The two publish their widths (`--ask-dock-width` here,
 * `--settings-width` in Settings.tsx) so the pair centres as one row.
 *
 * Bottom sheet on phones, right-hand panel from `sm`. Stays mounted while
 * closed so both transitions play, with `inert` keeping it out of the tab order
 * in between. The thread lives in sessionStorage so it survives a reload and a
 * client navigation, but not a new tab.
 *
 * Full write-up: docs/patterns/ask-rahul-panel.md.
 */

const PANEL_ID = "ask-rahul-panel";

/* The floating bar is the landing's default; the pill is its minimised state.
   Minimising holds for the session, like the thread. Landing only for now:
   the plan is a page-aware bar on every route, YamDrive first (docs/BACKLOG.md). */
const BAR_ROUTES = BOTTOM_DOCK_ROUTES;
const BAR_MINIMISED_KEY = "ask-rahul-bar-minimised";
/** Let the landing's own entrance settle before the bar rises in. */
const BAR_ENTER_DELAY_MS = 500;

/* The `sm` breakpoint, read live: on a bar route at this width and up the
   panel opens as a sheet growing out of the bar instead of sliding in from
   the side. Server and first client render assume the narrow layout. */
const SM_UP = "(min-width: 640px)";
function subscribeSmUp(onChange: () => void) {
  const query = window.matchMedia(SM_UP);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const readSmUp = () => window.matchMedia(SM_UP).matches;
const readSmUpOnServer = () => false;

/* A touch phone, where the minimal site types with its own keyboard
   (MetroKeyboard). Narrow desktop windows keep the normal field: they have a
   hardware keyboard. */
const TOUCH_PHONE = "(max-width: 640px) and (pointer: coarse)";
function subscribeTouchPhone(onChange: () => void) {
  const query = window.matchMedia(TOUCH_PHONE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const readTouchPhone = () => window.matchMedia(TOUCH_PHONE).matches;
const readTouchPhoneOnServer = () => false;

/* Header controls: round, a hairline border like the bar's chevron, and a
   little air between them, so they read as a set of buttons rather than
   loose glyphs beside the title. */
const HEADER_ICON =
  "ask-tip relative inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-secondary)] transition-colors hover:border-[var(--text-secondary)] hover:bg-[var(--bg-color)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-color)]";

/* Routes that pin their own appearance and carry no Ask at all. Settings
   keeps its own list, which still has /interactive. /building is one
   full-page chart with only a back link (Rahul, 27 November 2026). */
const HIDDEN_ROUTES = ["/", "/design-studies", "/synclo-patient", "/synclo-qms", "/synclo-doctor", "/synclo-checkin", "/synclo-checkin/tablet", "/realms", "/netflix", "/apple-fitness", "/uber", "/agentux/architecture/board", "/building"];

/* Routes that open the panel from an entry point of their own, so the
   floating pill stays off. /interactive opens it from Clippy, the paperclip
   on its desk, and Clippy greets you in the empty thread (Memo, a sticky
   note, until 25 November 2026). */
const TRIGGERLESS_ROUTES = ["/interactive"];

type RahulMessage = Extract<AskMessage, { role: "rahul" }>;

const uid = chatUid;

function fromApi(body: AskPublicResponse): Partial<RahulMessage> {
  switch (body.kind) {
    case "answer":
    case "closest":
      return {
        kind: body.kind,
        answer: body.answer,
        confidence: body.confidence,
        alternatives: body.alternatives.map(({ id, question }) => ({ id, question })),
      };
    case "none":
    case "offtopic":
      return {
        kind: body.kind,
        confidence: body.confidence,
        alternatives: body.alternatives.map(({ id, question }) => ({ id, question })),
      };
    case "error":
    default:
      return { kind: "error", errorReason: body.kind === "error" ? body.reason : "upstream" };
  }
}

function autosize(el: HTMLTextAreaElement) {
  el.style.height = "auto";
  el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
}

export default function AskRahul() {
  const pathname = usePathname();
  const minimal = isMinimalRoute(pathname);
  const SendIcon = minimal ? MetroArrowUp : ArrowUpIcon;
  const BackIcon = minimal ? MetroArrowLeft : ArrowLeftIcon;
  const FoldIcon = minimal ? MetroChevronDown : CaretDownIcon;
  const HistoryIcon = minimal ? MetroHistory : ClockCounterClockwiseIcon;
  const EditIcon = minimal ? MetroEdit : PencilSimpleIcon;
  const CloseIcon = minimal ? MetroClose : XIcon;
  const dockIntro = useDockIntro(BAR_ROUTES.includes(pathname));
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<AskMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [view, setView] = useState<"chat" | "history">("chat");
  /* The empty thread's chips on a page with answers of its own, which the
     server holds (/for/nik). Fetched once the panel opens there. */
  const [pageChips, setPageChips] = useState<{ path: string; chips: AskChipLabel[] } | null>(null);
  const chatState = useSyncExternalStore(
    askChats.subscribe,
    askChats.getSnapshot,
    askChats.getServerSnapshot,
  );
  const loadedRef = useRef(false);
  const busyRef = useRef(false);
  const lastQuestionRef = useRef<string | null>(null);
  // Read by `submit`, which stays stable, to find the answer a follow-up leans on.
  const messagesRef = useRef<AskMessage[]>([]);
  // Also read by `submit`: the page the visitor asks from. The panel stays
  // mounted across client navigations, so this follows them.
  const pathnameRef = useRef(pathname);
  const triggerRef = useRef<HTMLButtonElement>(null);
  /* Whatever opened the panel, so focus can return there on a route with no
     pill (Clippy on /interactive). */
  const openerRef = useRef<HTMLElement | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const barInputRef = useRef<HTMLInputElement>(null);
  const barRestoreRef = useRef<HTMLButtonElement>(null);
  const [barReady, setBarReady] = useState(false);
  const [barMinimised, setBarMinimised] = useState(false);
  const [barEngaged, setBarEngaged] = useState(false);
  const [barPeek, setBarPeek] = useState(false);
  const smUp = useSyncExternalStore(subscribeSmUp, readSmUp, readSmUpOnServer);
  /* On the minimal site, on a touch phone, the question is typed on our own
     Metro keyboard, with cancel and send below the keys (MetroKeyboard). */
  const touchPhone = useSyncExternalStore(subscribeTouchPhone, readTouchPhone, readTouchPhoneOnServer);
  const ownKeyboard = minimal && touchPhone;
  const [keyboardUp, setKeyboardUp] = useState(false);
  // Expanded bar: on the landing, from `sm`, the conversation opens as a sheet
  // where the bar sits. It is the bar grown upward, so it does not dim or lock
  // the page, and its down chevron collapses it back down. Everywhere else it is the
  // side panel (or the phone bottom sheet), opened from the pill.
  const sheet = BAR_ROUTES.includes(pathname) && smUp;

  /* Focus whichever entry point is on screen, once state has rendered: the bar,
     its minimised button, or the top pill. Hidden ones are inert or, on phones,
     display: none (no client rects), so the first usable one wins. Reads refs
     only, so the callbacks that use it can stay stable. */
  function focusEntryPoint() {
    const usable = (el: HTMLElement | null) =>
      el && el.getClientRects().length > 0 && !el.closest("[inert]") ? el : null;
    const target =
      usable(barInputRef.current) ?? usable(barRestoreRef.current) ?? usable(triggerRef.current) ?? usable(openerRef.current);
    target?.focus({ preventScroll: true });
  }

  /* A chip on a page with answers of its own goes to the server: the bank in
     this bundle may hold a different answer for it there, or none at all. No
     model call, so it is quick, but it still shows as pending. */
  const pickOnServer = useCallback(async (id: string, label: string | undefined, page: string) => {
    if (busyRef.current) return;
    const question = label ?? getAskAnswer(id)?.question;
    const pendingId = uid();
    const visitor: AskMessage[] = question ? [{ id: uid(), role: "visitor", text: question }] : [];
    if (question) lastQuestionRef.current = question;
    setMessages((m) => [...m, ...visitor, { id: pendingId, role: "rahul", status: "pending" }]);
    busyRef.current = true;
    setBusy(true);

    let done: Partial<RahulMessage>;
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pick: id, page }),
      });
      const body = (await res.json().catch(() => null)) as AskPublicResponse | null;
      // A pick, like a bank chip: nothing was routed, so no confidence.
      done = body ? { ...fromApi(body), confidence: null } : { kind: "error", errorReason: "upstream" };
    } catch {
      done = { kind: "error", errorReason: "network" };
    }

    setMessages((m) =>
      m.map((x) => (x.id === pendingId && x.role === "rahul" ? { ...x, ...done, status: "done" } : x)),
    );
    busyRef.current = false;
    setBusy(false);
  }, []);

  const pushBankAnswer = useCallback((id: string, label?: string) => {
    const page = pathnameRef.current;
    if (hasServerAnswers(page)) {
      void pickOnServer(id, label, page);
      return;
    }
    const entry = getAskAnswer(id);
    if (!entry) return;
    setMessages((m) => [
      ...m,
      { id: uid(), role: "visitor", text: entry.question },
      {
        id: uid(),
        role: "rahul",
        status: "done",
        kind: "answer",
        answer: toPublicAnswer(entry),
        confidence: null,
      },
    ]);
  }, [pickOnServer]);

  const submit = useCallback(async (raw: string) => {
    const text = raw.replace(/\s+/g, " ").trim();
    if (!text || text.length > ASK_QUESTION_MAX_LENGTH || busyRef.current) return;
    setDraft("");

    const visitor: AskMessage = { id: uid(), role: "visitor", text };
    const local = matchLocalReply(text);
    if (local) {
      setMessages((m) => [
        ...m,
        visitor,
        { id: uid(), role: "rahul", status: "done", kind: "local", text: local },
      ]);
      return;
    }

    // The entry the thread showed last, and everything it has shown.
    const shown = messagesRef.current.flatMap((m) =>
      m.role === "rahul" && m.answer ? [m.answer.id] : [],
    );
    const previous = shown.at(-1) ?? null;

    if (previous && isMoreRequest(text)) {
      const fresh = (ids: readonly string[]) => ids.filter((id) => !shown.includes(id));
      // The last answer as shown: on a page with answers of its own, its
      // follow-ups carry labels the bank may not have.
      const lastAnswer = messagesRef.current
        .flatMap((m) => (m.role === "rahul" && m.answer ? [m.answer] : []))
        .at(-1);
      const nextIds = fresh(lastAnswer?.next ?? getAskAnswer(previous)?.next ?? []);
      const ids = (nextIds.length > 0 ? nextIds : fresh(suggestedAskIds)).slice(0, 3);
      setMessages((m) => [
        ...m,
        visitor,
        {
          id: uid(),
          role: "rahul",
          status: "done",
          kind: "local",
          text: [ids.length > 0 ? "Yes. Here is where I would go next." : "That covers what I have written so far. Ask me directly and I will reply."],
          alternatives: ids.flatMap((id) => {
            const question =
              lastAnswer?.nextChips?.find((chip) => chip.id === id)?.question ?? getAskAnswer(id)?.question;
            return question ? [{ id, question }] : [];
          }),
        },
      ]);
      return;
    }

    lastQuestionRef.current = text;
    const pendingId = uid();
    setMessages((m) => [...m, visitor, { id: pendingId, role: "rahul", status: "pending" }]);
    busyRef.current = true;
    setBusy(true);

    /* A demo on the Playground: typed questions are answered by the
       portfolio's /api/ask, which does not live on this site. The bank's
       chips still answer here, with no network call. */
    const done: Partial<RahulMessage> = { kind: "error", errorReason: "demo" };

    setMessages((m) =>
      m.map((x) => (x.id === pendingId && x.role === "rahul" ? { ...x, ...done, status: "done" } : x)),
    );
    busyRef.current = false;
    setBusy(false);
  }, []);

  const openPanel = useCallback(
    (detail?: AskRahulOpenDetail) => {
      const active = document.activeElement;
      if (active instanceof HTMLElement && !panelRef.current?.contains(active)) openerRef.current = active;
      if (!loadedRef.current) {
        loadedRef.current = true;
        const restored = askChats.currentMessages();
        // Set the ref now, not after the render: a question submitted in this
        // same call (the landing bar after a reload) must see the restored
        // thread, or a follow-up goes to Jev without the answer it leans on.
        messagesRef.current = restored;
        setMessages(restored);
      }
      setOpen(true);
      setView("chat");
      void uiSound.play("whoosh");
      if (detail?.answerId) pushBankAnswer(detail.answerId);
      else if (detail?.question) void submit(detail.question);
    },
    [pushBankAnswer, submit],
  );

  // Every close path plays its cue here, so the buttons that call this carry
  // `data-ui-sound="none"`: otherwise UiSoundProvider's pointerdown tick lands
  // first and the tap sounds twice (clearest on touch, where pointerdown and
  // click are a whole tap apart).
  const closePanel = useCallback(() => {
    setOpen(false);
    setKeyboardUp(false);
    void uiSound.play("click");
    // Focus goes back to whichever entry point is on screen once the panel's
    // state has rendered: the bar while it is up (it is inert until then),
    // otherwise the visible pill or the contextual app-bar opener.
    requestAnimationFrame(() => focusEntryPoint());
  }, []);

  const setMinimised = useCallback((minimised: boolean) => {
    setBarMinimised(minimised);
    try {
      window.sessionStorage.setItem(BAR_MINIMISED_KEY, minimised ? "1" : "0");
    } catch {
      // Private mode: holds for this page view only.
    }
    requestAnimationFrame(() => focusEntryPoint());
  }, []);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    pathnameRef.current = pathname;
  }, [pathname]);

  /* On a page with answers of its own, the empty thread's chips come from the
     server. Fetched on arrival rather than on open, so the panel never opens
     on the site's chips and swaps them a moment later. One small request, and
     only on those pages. */
  useEffect(() => {
    if (!hasServerAnswers(pathname) || pageChips?.path === pathname) return;
    let cancelled = false;
    fetch(`/api/ask?page=${encodeURIComponent(pathname)}`)
      .then((res) => res.json())
      .then((body: { chips?: AskChipLabel[] | null }) => {
        if (!cancelled && body.chips) setPageChips({ path: pathname, chips: body.chips });
      })
      .catch(() => {
        // The site's chips stay, and a pick still goes to the server.
      });
    return () => {
      cancelled = true;
    };
  }, [pathname, pageChips?.path]);

  /* The landing's dock: whichever Ask button shows (the pill on phones, the
     bar's minimised button from `sm`) publishes its width, so Settings can
     sit to its right and the pair centres as one row. The hidden one
     measures 0. */
  useEffect(() => {
    if (!BAR_ROUTES.includes(pathname)) return;
    const root = document.documentElement;
    const buttons = [triggerRef.current, barRestoreRef.current].filter(
      (el): el is HTMLButtonElement => el !== null,
    );
    const update = () => {
      const width = Math.max(0, ...buttons.map((el) => el.offsetWidth));
      root.style.setProperty("--ask-dock-width", `${width}px`);
    };
    const observer = new ResizeObserver(update);
    buttons.forEach((el) => observer.observe(el));
    update();
    return () => {
      observer.disconnect();
      root.style.removeProperty("--ask-dock-width");
    };
  }, [pathname]);

  /* The settings menu is opening above the dock: fold the bar so it does not
     cover the menu. A soft fold, like a click outside: not stored. */
  useEffect(() => {
    const fold = () => {
      setBarPeek(false);
      setBarMinimised(true);
    };
    window.addEventListener(ASK_RAHUL_FOLD_EVENT, fold);
    return () => window.removeEventListener(ASK_RAHUL_FOLD_EVENT, fold);
  }, []);

  // After a beat, read the session's minimised flag and let the bar rise in.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        /* Minimised unless the visitor opened it this session: the bar starts
           as the button in the landing's dock (3 November 2026). */
        setBarMinimised(window.sessionStorage.getItem(BAR_MINIMISED_KEY) !== "0");
      } catch {
        // Storage blocked: start minimised.
        setBarMinimised(true);
      }
      setBarReady(true);
    }, BAR_ENTER_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  /* Option B from the October 2026 review: once the visitor has engaged with
     the bar, a click anywhere outside it shrinks it to the button. Passive
     page clicks before that leave it alone, or the bar would vanish on the
     first click into the bio before anyone noticed it. This is a soft
     dismiss: not stored, and focus stays wherever they clicked. */
  const barShown = BAR_ROUTES.includes(pathname) && barReady && !barMinimised && !open;
  useEffect(() => {
    if (!barShown || !barEngaged) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest(".ask-bar, #" + PANEL_ID)) return;
      setBarMinimised(true);
      setBarEngaged(false);
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    return () => document.removeEventListener("pointerdown", onPointerDown, true);
  }, [barShown, barEngaged]);

  /* Focus the composer once the chat view has rendered. From Previous chats
     the composer's form is still `hidden` in this tick, so a direct focus()
     did nothing and focus fell to the body. */
  const focusComposer = () => requestAnimationFrame(() => textareaRef.current?.focus());

  // New chat: the current one stays in Previous chats; nothing is deleted.
  const startNewChat = useCallback(() => {
    askChats.startNew();
    setMessages([]);
    setView("chat");
    focusComposer();
  }, []);

  const openChat = useCallback((id: string) => {
    setMessages(askChats.open(id));
    setView("chat");
    focusComposer();
  }, []);

  const retry = useCallback(() => {
    const last = lastQuestionRef.current;
    if (!last) return;
    // Drop the failed turn so the retry does not read as a repeat.
    setMessages((m) => {
      const trimmed = [...m];
      if (trimmed.at(-1)?.role === "rahul") trimmed.pop();
      if (trimmed.at(-1)?.role === "visitor") trimmed.pop();
      return trimmed;
    });
    void submit(last);
  }, [submit]);

  // Tell a page's own entry point what the panel is doing (Clippy on /interactive).
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent<AskRahulStateDetail>(ASK_RAHUL_STATE_EVENT, { detail: { open, busy } }),
    );
  }, [open, busy]);

  // Any page can open the panel by raising the event.
  useEffect(() => {
    const onOpen = (event: Event) => openPanel((event as CustomEvent<AskRahulOpenDetail>).detail);
    window.addEventListener(ASK_RAHUL_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(ASK_RAHUL_OPEN_EVENT, onOpen);
  }, [openPanel]);

  // While open: Escape closes, Tab stays inside, the page behind does not
  // scroll, and the composer takes focus once the slide has started.
  useEffect(() => {
    if (!open) return;

    function trapTab(event: KeyboardEvent) {
      const root = panelRef.current;
      if (!root) return;
      const focusables = Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      } else if (!root.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      // An image zoomed from the work rail sits above the panel and owns
      // Escape and focus until it closes; ImageZoomProvider marks the body.
      if (document.body.dataset.lightboxOpen) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closePanel();
      } else if (event.key === "Tab") {
        trapTab(event);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    // The sheet sits on the page rather than over it, so the page keeps scrolling.
    const body = document.body;
    const previousOverflow = body.style.overflow;
    const lockPhone = minimal && !smUp;
    const reading = { x: scrollX, y: scrollY, path: pathnameRef.current };
    const previousPosition = { position: body.style.position, top: body.style.top, left: body.style.left, width: body.style.width };
    if (!sheet) body.style.overflow = "hidden";
    // overflow:hidden alone lets iOS pan the article to its focused textarea.
    // Pin the article at its reading position while the dialog owns scrolling.
    if (lockPhone) Object.assign(body.style, {
      position: "fixed", top: `${-reading.y}px`, left: `${-reading.x}px`, width: "100%",
    });
    const focusTimer = window.setTimeout(
      () => textareaRef.current?.focus({ preventScroll: true }),
      80,
    );

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      body.style.overflow = previousOverflow;
      if (lockPhone) {
        Object.assign(body.style, previousPosition);
        if (pathnameRef.current === reading.path)
          window.scrollTo({ left: reading.x, top: reading.y, behavior: "instant" });
      }
      window.clearTimeout(focusTimer);
    };
  }, [open, closePanel, sheet, minimal, smUp]);

  // Safari's keyboard shrinks the visual viewport without resizing dvh. Keep
  // the entire phone dialog in that visible rectangle, not just its composer.
  useEffect(() => {
    const panel = panelRef.current;
    const viewport = window.visualViewport;
    if (!open || !minimal || smUp || !panel || !viewport) return;
    let frame = 0;
    function fit() {
      frame = 0;
      const gap = Math.min(48, viewport!.height * 0.08);
      panel!.style.setProperty("--ask-visible-top", `${viewport!.offsetTop + gap}px`);
      panel!.style.setProperty("--ask-visible-height", `${viewport!.height - gap}px`);
      panel!.dataset.viewportFit = "true";
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(fit);
    }
    fit();
    viewport.addEventListener("resize", schedule);
    viewport.addEventListener("scroll", schedule);
    return () => {
      cancelAnimationFrame(frame);
      viewport.removeEventListener("resize", schedule);
      viewport.removeEventListener("scroll", schedule);
      delete panel.dataset.viewportFit;
      panel.style.removeProperty("--ask-visible-top");
      panel.style.removeProperty("--ask-visible-height");
    };
  }, [open, minimal, smUp]);

  // Save settled turns into the current chat; keep the newest turn in view.
  useEffect(() => {
    if (loadedRef.current) askChats.saveCurrent(messages);
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages]);

  // A cleared composer shrinks back to one line.
  useEffect(() => {
    if (draft === "" && textareaRef.current) textareaRef.current.style.height = "auto";
  }, [draft]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submit(draft);
  }

  /* Our own keyboard types where the caret is, as the phone's would. */
  function editDraft(edit: (start: number, end: number) => { text: string; caret: number }) {
    const el = textareaRef.current;
    const start = el?.selectionStart ?? draft.length;
    const end = el?.selectionEnd ?? draft.length;
    const { text, caret } = edit(start, end);
    const next = text.slice(0, ASK_QUESTION_MAX_LENGTH);
    setDraft(next);
    requestAnimationFrame(() => {
      if (!el) return;
      const at = Math.min(caret, next.length);
      el.setSelectionRange(at, at);
      autosize(el);
    });
  }
  const typeIntoDraft = (text: string) =>
    editDraft((start, end) => ({ text: draft.slice(0, start) + text + draft.slice(end), caret: start + text.length }));
  const deleteFromDraft = () =>
    editDraft((start, end) =>
      start === end
        ? { text: draft.slice(0, Math.max(0, start - 1)) + draft.slice(end), caret: Math.max(0, start - 1) }
        : { text: draft.slice(0, start) + draft.slice(end), caret: start },
    );
  function closeKeyboard() {
    setKeyboardUp(false);
    textareaRef.current?.blur();
  }

  function onComposerKeyDown(event: ReactKeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      void submit(draft);
    }
  }

  // After every hook: the component stays mounted across client navigations.
  if (HIDDEN_ROUTES.includes(pathname)) return null;

  const triggerless = TRIGGERLESS_ROUTES.includes(pathname);
  const canSend = !busy && draft.trim().length > 0;
  const keyboardShown = ownKeyboard && open && keyboardUp && view === "chat";
  // On an empty thread, the most recent other chat is offered as "Continue":
  // a later visit starts fresh rather than opening onto last week's thread.
  const lastChat = chatState.chats.find((c) => c.id !== chatState.currentId);
  const resume =
    messages.length === 0 && lastChat
      ? { title: chatTitle(lastChat), onResume: () => openChat(lastChat.id) }
      : undefined;
  const barRoute = BAR_ROUTES.includes(pathname);
  const barState: AskBarState =
    open || !barRoute || !barReady
      ? "away"
      : barMinimised && !barPeek
        ? "minimised"
        : "shown";
  // On a bar route the bar owns all three states, minimised included, so the
  // top pill stays hidden (from `sm`) from the first paint.
  const pillHidden = barRoute;
  /* In the landing's dock: centred with the settings controls to its right,
     so it moves left by half their width and the gap. */
  const triggerPlace = barRoute
    ? "left-1/2 bottom-[max(1rem,calc(env(safe-area-inset-bottom)+0.5rem))]"
    : "right-[calc(var(--settings-width,44px)+20px)] top-3.5 sm:right-[calc(var(--settings-width,44px)+24px)] sm:top-[1.125rem]";
  const dockTranslate = barRoute
    ? { translate: "calc(-50% - (var(--settings-width, 0px) + 8px) / 2) 0" }
    : undefined;

  return (
    <>
      {triggerless ? null : (
      <button
        ref={triggerRef}
        type="button"
        onClick={() => (open ? closePanel() : openPanel())}
        data-ui-sound="none"
        aria-controls={PANEL_ID}
        aria-expanded={open}
        aria-haspopup="dialog"
        style={{ ...dockTranslate, ...(dockIntro ? at(INTRO.dock) : {}) }}
        className={`ask-trigger fixed ${triggerPlace} z-[10000] inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--surface-color)] pl-3 pr-3.5 text-[13px] font-medium text-[var(--text-secondary)] shadow-[var(--shadow-1)] motion-safe:transition-[opacity,color,transform] motion-safe:duration-150 motion-safe:ease-out hover:text-[var(--text-primary)] hover:opacity-100 active:scale-95 focus-visible:text-[var(--text-primary)] focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-color)] ${
          open ? "opacity-100" : "opacity-90"
        } ${pillHidden ? "sm:hidden" : ""} ${dockIntro ? introStyles.dockRise : ""}`}
      >
        {minimal ? <MetroChat size={18} /> : <AskAvatar />}
        <span>
          Ask Rahul
        </span>
      </button>
      )}

      {barRoute ? (
        <AskRahulBar
          intro={dockIntro}
          state={barState}
          inputRef={barInputRef}
          onAsk={(question) => openPanel({ question })}
          onPick={(answerId) => openPanel({ answerId })}
          restoreRef={barRestoreRef}
          onMinimise={() => {
            setBarPeek(false);
            setMinimised(true);
          }}
          onRestore={() => {
            setBarPeek(false);
            setMinimised(false);
          }}
          onEngage={() => {
            setBarEngaged(true);
            // Engaging with a peeked bar keeps it: it is restored for real.
            // No focus move here; the visitor is already where they clicked.
            if (barPeek) {
              setBarPeek(false);
              setBarMinimised(false);
              try {
                window.sessionStorage.setItem(BAR_MINIMISED_KEY, "0");
              } catch {
                // Storage blocked: restored for this page view.
              }
            }
          }}
          peeking={barPeek}
          onPeek={setBarPeek}
        />
      ) : null}

      <div
        aria-hidden="true"
        onClick={closePanel}
        data-open={open}
        className={`ask-scrim fixed inset-0 z-[10002] ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />

      <div
        ref={panelRef}
        id={PANEL_ID}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-hidden={!open}
        inert={!open}
        data-open={open ? "true" : "false"}
        data-variant={sheet ? "sheet" : "panel"}
        className={`ask-panel fixed z-[10003] flex flex-col overflow-hidden bg-[var(--surface-color)] shadow-[var(--shadow-3)] ${
          sheet
            ? "inset-x-0 bottom-6 mx-auto max-h-[min(80vh,52rem)] min-h-[min(50vh,28rem)] w-[min(40rem,calc(100vw-10rem))] rounded-2xl border border-[var(--border-color)]"
            : "inset-x-0 bottom-0 h-[min(88dvh,calc(100dvh-3rem))] rounded-t-2xl border-t border-[var(--border-color)] sm:inset-y-0 sm:left-auto sm:right-0 sm:h-full sm:w-[400px] sm:max-w-[calc(100vw-2rem)] sm:rounded-none sm:border-l sm:border-t-0"
        } ${open ? "" : "pointer-events-none"}`}
      >
        <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
          <span className="h-1 w-9 rounded-full bg-[var(--text-secondary)]/30" />
        </div>

        {/* One scroller for the whole body. The header and the composer are
            sticky inside it, on translucent blurred chrome, so the thread
            scrolls under both and each shades the edge it shares with the
            text (`.ask-chrome-top` / `.ask-chrome-bottom` in globals.css). */}
        <div
          ref={scrollRef}
          className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain"
        >
          <header className="ask-chrome-top sticky top-0 z-10 flex items-center justify-between gap-3 px-4 pb-2 pt-3">
            {view === "history" ? (
              <div className="flex min-w-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => setView("chat")}
                  aria-label="Back to the chat"
                  data-tip="Back"
                  className={`-ml-1 mr-1 ${HEADER_ICON}`}
                >
                  <BackIcon size={minimal ? 18 : 14} aria-hidden="true" />
                </button>
                <h2 id={titleId} className="text-[15px] font-medium text-[var(--text-primary)]">
                  Previous chats
                </h2>
              </div>
            ) : (
              <h2 id={titleId} className="text-[15px] font-medium text-[var(--text-primary)]" translate="no">
                Ask Rahul
              </h2>
            )}
            <div className="flex items-center gap-2">
              {view === "chat" && chatState.chats.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setView("history")}
                  aria-label="Previous chats"
                  data-tip="Previous chats"
                  className={HEADER_ICON}
                >
                  <HistoryIcon size={minimal ? 18 : 14} aria-hidden="true" />
                </button>
              ) : null}
              {view === "chat" && messages.length > 0 ? (
                <button
                  type="button"
                  onClick={startNewChat}
                  aria-label="New chat"
                  data-tip="New chat"
                  className={HEADER_ICON}
                >
                  <EditIcon size={minimal ? 18 : 14} aria-hidden="true" />
                </button>
              ) : null}
              <button
                type="button"
                onClick={closePanel}
                data-ui-sound="none"
                aria-label={sheet ? "Collapse Ask Rahul to the bar" : "Close Ask Rahul"}
                data-tip={sheet ? "Collapse" : "Close"}
                data-tip-align="end"
                className={HEADER_ICON}
              >
                {sheet ? (
                  <FoldIcon size={minimal ? 18 : 14} weight="bold" aria-hidden="true" />
                ) : (
                  <CloseIcon size={minimal ? 18 : 14} aria-hidden="true" />
                )}
              </button>
            </div>
          </header>

          <div className="flex-1 px-4 py-4" aria-live="polite">
            {view === "history" ? (
              <AskHistory
                chats={chatState.chats}
                currentId={chatState.currentId}
                onOpen={openChat}
                onDelete={(id) => {
                  askChats.remove(id);
                  if (id === chatState.currentId) setMessages([]);
                }}
                onClearAll={() => {
                  askChats.clearAll();
                  setMessages([]);
                  setView("chat");
                }}
                onNewChat={startNewChat}
              />
            ) : (
              <AskMessages
                messages={messages}
                onPick={pushBankAnswer}
                onNavigate={closePanel}
                onRetry={retry}
                resume={resume}
                suggested={suggestedAskIdsFor(pathname)}
                suggestedChips={
                  hasServerAnswers(pathname) && pageChips?.path === pathname ? pageChips.chips : undefined
                }
                host={triggerless ? "clippy" : undefined}
              />
            )}
          </div>

          <form
            onSubmit={onSubmit}
            hidden={view === "history"}
            className="ask-chrome-bottom sticky bottom-0 z-10 px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
          >
            <div className="flex items-end gap-2 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] px-3 py-2 transition-colors focus-within:border-[var(--text-secondary)]">
              <textarea
                ref={textareaRef}
                rows={1}
                value={draft}
                maxLength={ASK_QUESTION_MAX_LENGTH}
                disabled={busy}
                onChange={(event) => {
                  setDraft(event.target.value.slice(0, ASK_QUESTION_MAX_LENGTH));
                  autosize(event.target);
                }}
                onKeyDown={onComposerKeyDown}
                placeholder="Ask about my work, team, or process"
                aria-label="Your question"
                inputMode={ownKeyboard ? "none" : undefined}
                onFocus={ownKeyboard ? () => setKeyboardUp(true) : undefined}
                onBlur={ownKeyboard ? () => setKeyboardUp(false) : undefined}
                enterKeyHint="send"
                autoComplete="off"
                className="ask-field max-h-32 min-h-6 flex-1 resize-none bg-transparent text-sm leading-6 text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                aria-label="Send"
                hidden={keyboardShown}
                disabled={!canSend}
                className="mb-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--text-primary)] text-[var(--bg-color)] transition-[opacity,transform] active:scale-95 disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-color)]"
              >
                <SendIcon size={minimal ? 18 : 14} weight="bold" aria-hidden="true" />
              </button>
            </div>
            {keyboardShown ? (
              <MetroKeyboard
                onType={typeIntoDraft}
                onDelete={deleteFromDraft}
                onSend={() => {
                  void submit(draft);
                  closeKeyboard();
                }}
                onCancel={() => {
                  setDraft("");
                  closeKeyboard();
                }}
                canSend={canSend}
                disabled={busy}
                empty={draft.length === 0}
              />
            ) : (
            <div className="relative mt-2 px-10">
              <p className="text-center text-[12px] text-[var(--text-secondary)]">
                Written by Rahul, matched to your question by{" "}
                <button
                  type="button"
                  onClick={() => pushBankAnswer("jev")}
                  aria-label="Jev: how it picks an answer"
                  className="underline underline-offset-2 transition-colors hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-color)]"
                >
                  Jev
                </button>
                .
              </p>
              {draft.length > ASK_QUESTION_MAX_LENGTH - 80 ? (
                <span className="absolute right-1 top-1/2 -translate-y-1/2 text-[11px] tabular-nums text-[var(--text-secondary)]">
                  {draft.length}/{ASK_QUESTION_MAX_LENGTH}
                </span>
              ) : null}
            </div>
            )}
          </form>
        </div>
      </div>
    </>
  );
}
