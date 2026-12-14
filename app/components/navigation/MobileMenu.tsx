import { useEffect, useRef, type RefObject } from "react";
import wordmarkChalk from "../../assets/brand/wordmark-chalk.png";
import { NavItemLink } from "./NavItemLink.tsx";
import type { NavItem } from "./nav-items.ts";
import { MAIN_CONTENT_ID } from "./site-shell.ts";
import styles from "./MobileMenu.module.css";

/** Must match the header's breakpoint in SiteHeader.module.css (64em = 1024px at a 16px default font). */
const DESKTOP_QUERY = "(min-width: 64em)";
const FOCUSABLE = "a[href], button:not([disabled])";

/**
 * Why the menu closed, which decides where keyboard focus goes next (set after the browser's own
 * restore, which always returns focus to the Menu button): dismiss (Close or Escape) → the Menu
 * button; navigate (a link, Back or Forward) → the start of the page's main content, without
 * scrolling away from where the visitor went; desktop (the window widened past the breakpoint) →
 * the wordmark, because the Menu button is hidden at that width.
 */
type CloseReason = "dismiss" | "navigate" | "desktop";

interface MobileMenuProps {
  id: string;
  items: readonly NavItem[];
  open: boolean;
  onClose: () => void;
  returnFocusTo: RefObject<HTMLButtonElement | null>;
  desktopFocusTo: RefObject<HTMLAnchorElement | null>;
}

function unlockPageScroll(): void {
  document.documentElement.style.overflow = "";
}

/**
 * Full-screen phone menu on a native modal <dialog>: the browser makes the page behind inert and
 * closes it on Escape; this component keeps Tab inside, locks page scrolling while it is open and
 * always unlocks it again, including when the header is removed with the menu still open.
 */
export function MobileMenu({ id, items, open, onClose, returnFocusTo, desktopFocusTo }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeReason = useRef<CloseReason>("dismiss");

  const closeFor = (reason: CloseReason): void => {
    const dialog = dialogRef.current;
    if (dialog?.open === true) {
      closeReason.current = reason;
      dialog.close();
    }
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog === null) {
      return;
    }
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      // Only the header closes it this way: the page changed (Back, Forward, a link) while it was open.
      closeReason.current = "navigate";
      dialog.close();
    }
  }, [open]);

  // Removing an open dialog fires no close event, so unlock the page when the menu itself goes away.
  useEffect(() => unlockPageScroll, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog === null) {
      return;
    }
    const handleClose = (): void => {
      unlockPageScroll();
      const reason = closeReason.current;
      closeReason.current = "dismiss";
      onClose();
      if (reason === "dismiss") {
        returnFocusTo.current?.focus();
      } else if (reason === "desktop") {
        desktopFocusTo.current?.focus();
      } else {
        document.getElementById(MAIN_CONTENT_ID)?.focus({ preventScroll: true });
      }
    };
    dialog.addEventListener("close", handleClose);
    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, [onClose, returnFocusTo, desktopFocusTo]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog === null) {
      return;
    }
    // A native modal lets Tab leave for the browser's own toolbar, and WebKit's Tab skips links
    // altogether (leaving only Close). The menu moves focus itself instead, through every item in
    // order and wrapping at both ends, so keyboard focus always stays on the menu while it is open.
    const keepTabInside = (event: KeyboardEvent): void => {
      if (event.key !== "Tab") {
        return;
      }
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (focusable.length === 0) {
        return;
      }
      event.preventDefault();
      const current = focusable.findIndex((element) => element === document.activeElement);
      const step = event.shiftKey ? -1 : 1;
      const nextIndex =
        current === -1
          ? event.shiftKey
            ? focusable.length - 1
            : 0
          : (current + step + focusable.length) % focusable.length;
      focusable[nextIndex]?.focus();
    };
    dialog.addEventListener("keydown", keepTabInside);
    return () => {
      dialog.removeEventListener("keydown", keepTabInside);
    };
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const closeOnDesktop = (): void => {
      const dialog = dialogRef.current;
      if (desktop.matches && dialog?.open === true) {
        closeReason.current = "desktop";
        dialog.close();
      }
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, []);

  return (
    <dialog ref={dialogRef} id={id} aria-label="Menu" className={`material-granite ${styles.dialog}`}>
      <div className={styles.bar}>
        <img src={wordmarkChalk} alt="Osborn Renovations" width={357} height={96} className={styles.wordmark} />
        <button
          type="button"
          className={styles.close}
          onClick={() => {
            closeFor("dismiss");
          }}
        >
          Close
        </button>
      </div>
      <nav aria-label="Main menu" className={styles.nav}>
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.href} className={item.emphasis === "button" ? styles.buttonItem : styles.item}>
              <NavItemLink
                item={item}
                variant="menu"
                onNavigate={() => {
                  closeFor("navigate");
                }}
              />
            </li>
          ))}
        </ul>
      </nav>
    </dialog>
  );
}
