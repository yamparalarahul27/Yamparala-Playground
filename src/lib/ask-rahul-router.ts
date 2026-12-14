/**
 * The types the Ask Rahul panel reads from `/api/ask`.
 *
 * On the portfolio this file is the router itself: it asks TypeSafe's Jev
 * which written answer fits a typed question. The Playground does not run
 * the router (typed questions get a demo reply, see AskRahul.tsx), so only
 * the shapes the panel's components share are kept here.
 */
import type { AskPublicAnswer } from "./ask-rahul";

export type AskAlternative = { id: string; question: string; p: number };

export type { AskPublicAnswer };

/** What `/api/ask` returns to the panel on the portfolio. */
export type AskPublicResponse =
  | {
      kind: "answer" | "closest";
      answer: AskPublicAnswer;
      confidence: number;
      covered: number;
      alternatives: AskAlternative[];
    }
  | {
      kind: "none" | "offtopic";
      confidence: number;
      covered: number;
      alternatives: AskAlternative[];
    }
  | {
      kind: "error";
      reason:
        | "config"
        | "auth"
        | "busy"
        | "invalid"
        | "upstream"
        | "timeout"
        | "ratelimited"
        | "bad_request";
    };
