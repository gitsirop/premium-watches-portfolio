/* Activate the preloaded web-font stylesheet without blocking first paint. */
(() => {
  const href = "https://fonts.googleapis.com/css2?family=Literata:opsz,wght@7..72,400&family=Raleway:wght@400&display=optional";
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  link.crossOrigin = "anonymous";
  link.media = "all";
  document.head.append(link);
})();
