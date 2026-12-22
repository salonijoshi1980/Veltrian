import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import AccessibilityControls from "./AccessibilityControls";
import { KEYS, initScript } from "./preferences";

const root = document.documentElement;

describe("AccessibilityControls", () => {
  beforeEach(() => {
    localStorage.clear();
    root.className = "";
    root.removeAttribute("style");
    window.matchMedia = () => ({
      matches: true,
      addEventListener() {},
      removeEventListener() {},
    });
  });
  afterEach(cleanup);

  it("follows the system theme until a choice is made, then remembers it", () => {
    render(<AccessibilityControls />);
    expect(root.classList.contains("dark")).toBe(true);
    expect(localStorage.getItem(KEYS.theme)).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Switch to light mode" }));
    expect(root.classList.contains("dark")).toBe(false);
    expect(localStorage.getItem(KEYS.theme)).toBe("light");
  });

  it("changes text size and contrast, and Escape closes the panel", () => {
    render(<AccessibilityControls />);
    fireEvent.click(screen.getByRole("button", { name: "Accessibility settings" }));
    fireEvent.click(screen.getByLabelText("large"));
    fireEvent.click(screen.getByLabelText("High contrast"));
    expect(root.style.fontSize).toBe("112.5%");
    expect(root.classList.contains("contrast")).toBe(true);

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("group", { name: "Accessibility settings" })).toBeNull();
  });

  it("applies saved preferences before React loads", () => {
    localStorage.setItem(KEYS.theme, "light");
    localStorage.setItem(KEYS.fontSize, "small");
    new Function(initScript)();
    expect(root.classList.contains("dark")).toBe(false);
    expect(root.style.fontSize).toBe("87.5%");
  });
});
