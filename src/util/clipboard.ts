import { StateSetter } from "@/captcha";

/**
 * Copies text to clipboard.
 * @param text Text to be copied.
 * @param setCopied State setter to indicate successful copying.
 * @returns 
 */
export function getCopyLinkToClipboardFunction(text: string, setCopied: StateSetter<boolean>) {
  return async function copyLinkToClipboardFunction(event: any) {
    event?.preventDefault?.();

    let copiedTemp = false;
    try {
      const clipboardItem = new ClipboardItem({
        "text/plain": new Blob([text], { type: "text/plain" })
      });
      // Now, we can write to the clipboard in Safari
      await navigator.clipboard.write([clipboardItem]);
      copiedTemp = true;
    } catch {
      try {
        await navigator.clipboard.writeText(text);
        copiedTemp = true;
      } catch { }
    }
    
    setCopied(copiedTemp);
  }
}