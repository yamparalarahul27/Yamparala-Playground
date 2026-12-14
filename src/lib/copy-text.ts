/**
 * Copy a string to the clipboard, with the execCommand fallback still in place.
 *
 * `navigator.clipboard` is unavailable on insecure origins and throws inside
 * Safari when the write is not close enough to a user gesture, so the textarea
 * route is not dead weight yet.
 *
 * Returns whether the copy is believed to have worked, so callers can pick their
 * own confirmation. (`EmailCopyButton` predates this and carries its own copy of
 * the same logic; worth folding in next time that file is touched.)
 */
export async function copyText(value: string): Promise<boolean> {
  const viaTextarea = () => {
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  };

  try {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(value);
        return true;
      } catch {
        return viaTextarea();
      }
    }
    return viaTextarea();
  } catch {
    return false;
  }
}
