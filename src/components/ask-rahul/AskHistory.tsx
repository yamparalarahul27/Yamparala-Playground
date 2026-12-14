"use client";

import { MinimalActionIcon } from "../minimal/icons/MinimalActionIcon";

import { useEffect, useState } from "react";
import { PencilSimpleIcon } from "@/components/icons/PencilSimple";
import { XIcon } from "@/components/icons/X";
import { chatAnswerCount, chatDay, chatTitle, type AskChat } from "../../lib/ask-rahul-chats";

/** How long "Clear all" waits for its second tap before standing down. */
const CONFIRM_MS = 3000;

/**
 * Previous chats, shown in place of the thread inside the same panel. Each row
 * is the chat's first question and how many answers it holds; opening one
 * makes it current, and the visitor can keep asking. Deleting is per row, or
 * "Clear all" behind a second tap, since it cannot be undone.
 *
 * Deleting the last row leaves the list empty, which used to be a dead end
 * with only the back arrow. The empty list offers "New chat" instead, the same
 * name and pencil as the header button.
 */
export default function AskHistory({
  chats,
  currentId,
  onOpen,
  onDelete,
  onClearAll,
  onNewChat,
}: {
  chats: readonly AskChat[];
  currentId: string | null;
  onOpen: (id: string) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
  onNewChat: () => void;
}) {
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    if (!confirming) return;
    const timer = window.setTimeout(() => setConfirming(false), CONFIRM_MS);
    return () => window.clearTimeout(timer);
  }, [confirming]);

  if (chats.length === 0) {
    return (
      <div className="ask-rise flex flex-col items-center gap-3 py-6 text-center">
        <p className="text-[14px] text-[var(--text-secondary)]">
          No previous chats yet. They are kept in this browser only.
        </p>
        <button
          type="button"
          onClick={onNewChat}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] px-3 py-1.5 text-[13px] text-[var(--text-primary)] transition-colors hover:border-[var(--text-secondary)] hover:bg-[var(--bg-color)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-color)]"
        >
          <MinimalActionIcon name="edit" fallback={PencilSimpleIcon} size={14} aria-hidden="true" />
          New chat
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <ul className="-mx-2 flex flex-col">
        {chats.map((chat) => {
          const answers = chatAnswerCount(chat);
          const current = chat.id === currentId;
          return (
            <li key={chat.id} className="ask-rise group flex items-start gap-1 rounded-lg hover:bg-[var(--bg-color)]">
              <button
                type="button"
                onClick={() => onOpen(chat.id)}
                className="flex min-w-0 flex-1 flex-col gap-0.5 rounded-lg px-2 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-color)]"
              >
                <span className="truncate text-[14px] text-[var(--text-primary)]">{chatTitle(chat)}</span>
                <span className="text-[12px] text-[var(--text-secondary)]">
                  {answers} {answers === 1 ? "answer" : "answers"} · {chatDay(chat.updatedAt)}
                  {current ? " · open now" : ""}
                </span>
              </button>
              <button
                type="button"
                onClick={() => onDelete(chat.id)}
                aria-label={`Delete chat: ${chatTitle(chat)}`}
                className="mr-1 mt-2 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[var(--text-secondary)] opacity-60 transition-opacity hover:text-[var(--text-primary)] hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] group-hover:opacity-100"
              >
                <MinimalActionIcon name="close" fallback={XIcon} size={13} aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>
      <div className="flex items-center justify-between gap-3 text-[12px] text-[var(--text-secondary)]">
        <span>Kept in this browser only.</span>
        <button
          type="button"
          onClick={() => {
            if (confirming) {
              setConfirming(false);
              onClearAll();
            } else {
              setConfirming(true);
            }
          }}
          className={`rounded-md px-1.5 py-1 transition-colors hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
            confirming ? "text-[var(--text-primary)]" : ""
          }`}
        >
          {confirming ? "Tap again to clear all" : "Clear all"}
        </button>
      </div>
    </div>
  );
}
