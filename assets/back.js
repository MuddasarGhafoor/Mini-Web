/* A round "back to all projects" button, fixed in the bottom-left corner of every MiniWeb project.
   Each project loads it with one line just before </body>:

     <script src="../assets/back.js" defer></script>

   The button is drawn inside a shadow root, so a project's own CSS can't restyle it,
   and its styles can't leak into the project. */

(() => {
  /* a project shown inside another page's frame keeps that page's own navigation */
  if (window.self !== window.top) return;

  /* the gallery is the folder above assets/, wherever the site is hosted */
  let gallery = new URL("../", document.currentScript.src);
  if (gallery.protocol === "file:") gallery = new URL("index.html", gallery);

  /* opened from the gallery: return to it with the same search and category */
  const from = document.referrer ? new URL(document.referrer) : null;
  const fromGallery = from !== null && from.origin === gallery.origin && from.pathname === gallery.pathname;

  const host = document.createElement("miniweb-back");
  /* inline and important, so no project rule can move or hide the button */
  for (const [property, value] of Object.entries({
    position: "fixed",
    left: "20px",
    bottom: "20px",
    "z-index": "2147483647",
    display: "block",
    margin: "0",
  })) {
    host.style.setProperty(property, value, "important");
  }

  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `
    <style>
      a {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: #253830;
        color: #f7f5ee;
        /* the light ring keeps the button visible on dark projects too */
        box-shadow: 0 0 0 1px rgba(247, 245, 238, 0.4), 0 6px 18px rgba(0, 0, 0, 0.28);
        opacity: 0.9;
        text-decoration: none;
        -webkit-tap-highlight-color: transparent;
        transition: transform 0.2s ease, opacity 0.2s ease, background-color 0.2s ease;
      }

      a:hover {
        opacity: 1;
        background: #2f6b4f;
        transform: translateX(-2px);
      }

      a:focus-visible {
        outline: 2px solid #8fc8a6;
        outline-offset: 3px;
      }

      svg {
        width: 18px;
        height: 18px;
        fill: none;
        stroke: currentColor;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      @media (prefers-reduced-motion: reduce) {
        a {
          transition: none;
        }
      }

      @media print {
        a {
          display: none;
        }
      }
    </style>

    <a href="${fromGallery ? from.href : gallery.href}" aria-label="Back to all MiniWeb projects" title="Back to all projects">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 12H5M11 18l-6-6 6-6" />
      </svg>
    </a>
  `;

  root.querySelector("a").addEventListener("click", (event) => {
    /* a plain click from the gallery goes back in history, which also restores where the visitor
       had scrolled to; ctrl or middle clicks, and pages that changed their own #hash, use the link */
    const plainClick = event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
    if (fromGallery && plainClick && !location.hash) {
      event.preventDefault();
      history.back();
    }
  });

  document.body.append(host);
})();
