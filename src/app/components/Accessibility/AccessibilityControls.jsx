import { useEffect, useRef, useState } from "react";
import { Moon, Sun, Settings } from "lucide-react";
import {
  KEYS,
  FONT_SIZES,
  readPreference,
  savePreference,
  systemPrefersDark,
  applyPreferences,
} from "./preferences";

const buttonClass =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-800 shadow-lg hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700";

export default function AccessibilityControls() {
  const [prefs, setPrefs] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const settingsRef = useRef(null);

  // Read storage after mount: it does not exist during pre-rendering
  useEffect(() => {
    const saved = readPreference(KEYS.theme);
    const fontSize = readPreference(KEYS.fontSize);
    setPrefs({
      theme:
        saved === "light" || saved === "dark"
          ? saved
          : systemPrefersDark() ? "dark" : "light",
      fontSize: FONT_SIZES[fontSize] ? fontSize : "medium",
      contrast: readPreference(KEYS.contrast) === "true",
    });
  }, []);

  useEffect(() => {
    if (prefs) applyPreferences(prefs);
  }, [prefs]);

  // Follow system changes until the person picks a theme
  useEffect(() => {
    const media = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!media) return;
    const onChange = (event) => {
      if (!readPreference(KEYS.theme)) {
        setPrefs((p) => p && { ...p, theme: event.matches ? "dark" : "light" });
      }
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        settingsRef.current?.focus();
      }
    };
    const onPointer = (event) => {
      if (!containerRef.current?.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [isOpen]);

  if (!prefs) return null;

  const update = (name, value) => {
    savePreference(KEYS[name], String(value));
    setPrefs((p) => ({ ...p, [name]: value }));
  };

  const useSystemTheme = () => {
    savePreference(KEYS.theme, null);
    setPrefs((p) => ({ ...p, theme: systemPrefersDark() ? "dark" : "light" }));
  };

  const isDark = prefs.theme === "dark";
  const themeLabel = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <div ref={containerRef} className="fixed bottom-4 left-4 z-[60]">
      {isOpen && (
        <div
          id="accessibility-panel"
          role="group"
          aria-label="Accessibility settings"
          className="mb-3 w-64 rounded-lg border border-slate-300 bg-white p-4 text-sm text-slate-900 shadow-xl dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        >
          <fieldset>
            <legend className="mb-2 font-medium">Text size</legend>
            <div className="flex justify-between">
              {Object.keys(FONT_SIZES).map((size) => (
                <label key={size} className="flex items-center gap-1 capitalize">
                  <input
                    type="radio"
                    name="font-size"
                    checked={prefs.fontSize === size}
                    onChange={() => update("fontSize", size)}
                  />
                  {size}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="mt-4 flex items-center gap-2">
            <input
              type="checkbox"
              checked={prefs.contrast}
              onChange={(event) => update("contrast", event.target.checked)}
            />
            High contrast
          </label>
          <button type="button" onClick={useSystemTheme} className="mt-4 underline">
            Use system theme
          </button>
        </div>
      )}
      <div className="flex gap-2">
        <button
          type="button"
          className={buttonClass}
          onClick={() => update("theme", isDark ? "light" : "dark")}
          aria-label={themeLabel}
          title={themeLabel}
        >
          {isDark ? <Sun aria-hidden="true" size={20} /> : <Moon aria-hidden="true" size={20} />}
        </button>
        <button
          ref={settingsRef}
          type="button"
          className={buttonClass}
          onClick={() => setIsOpen((open) => !open)}
          aria-label="Accessibility settings"
          aria-expanded={isOpen}
          aria-controls={isOpen ? "accessibility-panel" : undefined}
          title="Accessibility settings"
        >
          <Settings aria-hidden="true" size={20} />
        </button>
      </div>
    </div>
  );
}
