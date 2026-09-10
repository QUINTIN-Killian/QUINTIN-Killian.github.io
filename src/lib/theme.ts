/** Where the visitor's theme choice is remembered, in their browser only. */
export const STORAGE_KEY = "theme";

/** Id of the button that switches between the two themes. */
export const TOGGLE_ID = "theme-toggle";

/**
 * Inlined in the document head so it runs before the first paint, which keeps
 * a stored light theme from flashing dark. It also listens for clicks on the
 * switch from the very first byte, rather than waiting for a module to load.
 */
export const themeScript = `(function () {
  var root = document.documentElement;

  function store(theme) {
    try {
      localStorage.setItem(${JSON.stringify(STORAGE_KEY)}, theme);
    } catch (error) {
      // Storage is unavailable in some private windows; the theme still applies.
    }
  }

  try {
    if (localStorage.getItem(${JSON.stringify(STORAGE_KEY)}) === "light") {
      root.dataset.theme = "light";
    }
  } catch (error) {}

  document.addEventListener("click", function (event) {
    var target = event.target;
    if (!(target instanceof Element) || !target.closest(${JSON.stringify(`#${TOGGLE_ID}`)})) return;
    var next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    store(next);
  });
})();`;
