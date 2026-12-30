/* Theme button (all pages) and the contact form. */
(function () {
  "use strict";
  const root = document.documentElement, button = document.getElementById("theme");

  // The hubs on this address use the same setting.
  function label() { button.textContent = root.dataset.theme === "dark" ? "Light" : "Dark"; }
  button.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) { /* private mode */ }
    label();
  });
  label();

  // The site has no server, so the form hands the message to the visitor's email app.
  const form = document.getElementById("write");
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = form.elements, body = f.message.value + "\n\n" + f.name.value;
    location.href = document.getElementById("address").href + "?subject=" + encodeURIComponent(f.subject.value) +
      "&body=" + encodeURIComponent(body.replace(/\r?\n/g, "\r\n"));
  });
})();
