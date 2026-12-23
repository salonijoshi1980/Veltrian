// Theme and accessibility preferences, saved per browser in localStorage.
export const KEYS = {
  theme: "veltrian-theme", // "light" | "dark"; absent = follow the system
  fontSize: "veltrian-font-size", // "small" | "medium" | "large"
  contrast: "veltrian-high-contrast", // "true" | "false"
};

export const FONT_SIZES = { small: "87.5%", medium: "100%", large: "112.5%" };

export function readPreference(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null; // storage can be blocked, e.g. in private mode
  }
}

export function savePreference(key, value) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    // the choice still applies for this visit
  }
}

export function systemPrefersDark() {
  return !!window.matchMedia?.("(prefers-color-scheme: dark)").matches;
}

export function applyPreferences({ theme, fontSize, contrast }) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.classList.toggle("contrast", contrast);
  root.style.colorScheme = theme;
  root.style.fontSize = FONT_SIZES[fontSize] ?? FONT_SIZES.medium;
}

// Runs in <head> before the first paint so the page does not flash light.
export const initScript = `(function(){var r=document.documentElement,g=function(k){try{return localStorage.getItem(k)}catch(e){return null}};
var t=g("${KEYS.theme}"),s=g("${KEYS.fontSize}"),f=${JSON.stringify(FONT_SIZES)};
if(t!=="light"&&t!=="dark")t=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
if(t==="dark")r.classList.add("dark");if(g("${KEYS.contrast}")==="true")r.classList.add("contrast");
r.style.colorScheme=t;if(f[s])r.style.fontSize=f[s];})();`;
