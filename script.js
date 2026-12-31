// Loaded in <head> without defer, so the language is set before first paint.
(function () {
  const STORAGE_KEY = "bcr-lang";
  const DEFAULT_LANG = "en";
  // Key used in data-lang / data-set-lang → value of <html lang>.
  // styles.css hides the inactive language based on <html lang>.
  const LANGS = new Map([
    ["en", "en"],
    ["pt", "pt-BR"],
  ]);

  function readSavedLang() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (_) {
      return null; // storage blocked
    }
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {} // storage blocked: the choice lasts for this page only
  }

  function applyLang(lang) {
    document.documentElement.lang = LANGS.get(lang);
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.setLang === lang));
    });
  }

  const saved = readSavedLang();
  const initialLang = LANGS.has(saved) ? saved : DEFAULT_LANG;
  applyLang(initialLang);

  document.addEventListener("DOMContentLoaded", () => {
    applyLang(initialLang); // the buttons exist now
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLang(btn.dataset.setLang);
        saveLang(btn.dataset.setLang);
      });
    });

    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  });
})();
