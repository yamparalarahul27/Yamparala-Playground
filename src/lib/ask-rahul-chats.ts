/**
 * Ask Rahul's chats: the current conversation and up to ten previous ones,
 * kept in this browser only (localStorage). Nothing reaches a server.
 *
 * An external store, read with `useSyncExternalStore`, so the panel can save
 * from an effect (an external system, which is what effects are for) and still
 * re-render when the list changes. Snapshots are immutable and replaced on
 * every change, as that hook requires.
 *
 * A chat's title is its first question, verbatim: no generated titles, the
 * same honesty rule as the answers. "Current" is per browser session
 * (sessionStorage): a reload or a client navigation keeps the conversation
 * going, while a later visit starts fresh and offers the last chat as
 * "Continue".
 */

import type { AskMessage } from "../components/ask-rahul/AskMessages";

export type AskChat = {
  id: string;
  createdAt: number;
  updatedAt: number;
  messages: AskMessage[];
};

export type AskChatsSnapshot = {
  chats: readonly AskChat[];
  currentId: string | null;
};

const CHATS_KEY = "ask-rahul-chats-v1";
const CURRENT_KEY = "ask-rahul-current-chat";
/** The pre-history thread key, migrated once into a chat. */
const LEGACY_THREAD_KEY = "ask-rahul-thread-v1";
const MAX_CHATS = 10;
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;
const MAX_MESSAGES = 40;

const EMPTY: AskChatsSnapshot = { chats: [], currentId: null };

let snapshot: AskChatsSnapshot = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

export function chatUid() {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

function isMessage(value: unknown): value is AskMessage {
  if (!value || typeof value !== "object") return false;
  const m = value as Partial<AskMessage>;
  if (typeof m.id !== "string") return false;
  if (m.role === "visitor") return typeof (m as { text?: unknown }).text === "string";
  return m.role === "rahul" && (m as { status?: unknown }).status === "done";
}

function isChat(value: unknown): value is AskChat {
  if (!value || typeof value !== "object") return false;
  const c = value as Partial<AskChat>;
  return (
    typeof c.id === "string" &&
    typeof c.createdAt === "number" &&
    typeof c.updatedAt === "number" &&
    Array.isArray(c.messages)
  );
}

/** Settled turns only: a pending reply is never saved. */
function settled(messages: readonly AskMessage[]) {
  return messages
    .filter((m) => m.role === "visitor" || m.status === "done")
    .slice(-MAX_MESSAGES);
}

function prune(chats: AskChat[]) {
  const cutoff = Date.now() - MAX_AGE_MS;
  return chats
    .filter((c) => c.updatedAt >= cutoff && c.messages.some((m) => m.role === "visitor"))
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, MAX_CHATS);
}

function load() {
  loaded = true;
  let chats: AskChat[] = [];
  let currentId: string | null = null;
  try {
    const raw = window.localStorage.getItem(CHATS_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      chats = parsed.filter(isChat).map((c) => ({ ...c, messages: c.messages.filter(isMessage) }));
    }
    currentId = window.sessionStorage.getItem(CURRENT_KEY);

    // One-time move of the old single sessionStorage thread into a chat.
    const legacy = window.sessionStorage.getItem(LEGACY_THREAD_KEY);
    if (legacy) {
      window.sessionStorage.removeItem(LEGACY_THREAD_KEY);
      const messages = (JSON.parse(legacy) as unknown[]).filter(isMessage);
      if (messages.some((m) => m.role === "visitor")) {
        const now = Date.now();
        const chat = { id: chatUid(), createdAt: now, updatedAt: now, messages };
        chats = [chat, ...chats];
        currentId = chat.id;
      }
    }
  } catch {
    // Storage blocked or corrupt: start empty, in memory only.
  }
  chats = prune(chats);
  if (currentId && !chats.some((c) => c.id === currentId)) currentId = null;
  snapshot = { chats, currentId };
}

function commit(next: AskChatsSnapshot) {
  snapshot = next;
  try {
    window.localStorage.setItem(CHATS_KEY, JSON.stringify(next.chats));
    if (next.currentId) window.sessionStorage.setItem(CURRENT_KEY, next.currentId);
    else window.sessionStorage.removeItem(CURRENT_KEY);
  } catch {
    // Private mode or a full quota: the in-memory list still works.
  }
  listeners.forEach((listener) => listener());
}

export const askChats = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot(): AskChatsSnapshot {
    if (!loaded) load();
    return snapshot;
  },
  getServerSnapshot(): AskChatsSnapshot {
    return EMPTY;
  },

  /** The messages of the session's current chat, or none. */
  currentMessages(): AskMessage[] {
    const { chats, currentId } = askChats.getSnapshot();
    return chats.find((c) => c.id === currentId)?.messages ?? [];
  },

  /**
   * Save the thread as the current chat, creating it on the first question.
   * Only a changed thread moves a chat to the top: reopening an old chat
   * without asking anything leaves its place in the list alone.
   */
  saveCurrent(messages: readonly AskMessage[]) {
    const turns = settled(messages);
    if (!turns.some((m) => m.role === "visitor")) return;
    const { chats, currentId } = askChats.getSnapshot();
    const existing = chats.find((c) => c.id === currentId);
    if (existing && existing.messages.length === turns.length) return;
    const now = Date.now();
    const chat: AskChat = existing
      ? { ...existing, updatedAt: now, messages: turns }
      : { id: chatUid(), createdAt: now, updatedAt: now, messages: turns };
    commit({ chats: prune([chat, ...chats.filter((c) => c.id !== chat.id)]), currentId: chat.id });
  },

  /** Leave the current chat in the list and start a blank one. */
  startNew() {
    commit({ ...askChats.getSnapshot(), currentId: null });
  },

  /** Make a previous chat current; returns its messages. */
  open(id: string): AskMessage[] {
    const state = askChats.getSnapshot();
    const chat = state.chats.find((c) => c.id === id);
    if (!chat) return [];
    commit({ ...state, currentId: id });
    return chat.messages;
  },

  remove(id: string) {
    const { chats, currentId } = askChats.getSnapshot();
    commit({
      chats: chats.filter((c) => c.id !== id),
      currentId: currentId === id ? null : currentId,
    });
  },

  clearAll() {
    commit({ chats: [], currentId: null });
  },
};

/** The first question asked, which is the chat's title. */
export function chatTitle(chat: AskChat) {
  const first = chat.messages.find((m) => m.role === "visitor");
  return first && first.role === "visitor" ? first.text : "Untitled chat";
}

/** Replies in a chat, for the list's meta line. */
export function chatAnswerCount(chat: AskChat) {
  return chat.messages.filter((m) => m.role === "rahul").length;
}

/** "today", "yesterday", "3 days ago", by calendar day. */
export function chatDay(updatedAt: number, now = Date.now()) {
  const day = (t: number) => {
    const d = new Date(t);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  };
  const days = Math.round((day(now) - day(updatedAt)) / (24 * 60 * 60 * 1000));
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  return `${days} days ago`;
}
