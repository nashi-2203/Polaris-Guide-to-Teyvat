(() => {
  const isStandalone = window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: fullscreen)").matches ||
    window.navigator.standalone === true;

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js", {scope:"./"}).catch(error => {
        console.warn("Polaris offline support could not be registered:", error);
      });
    });
  }

  if (isStandalone) return;

  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let installPrompt = null;

  const style = document.createElement("style");
  style.textContent = `
    .polaris-install-button{position:fixed;z-index:1000;right:max(18px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));display:none;align-items:center;gap:9px;padding:12px 17px;border:1px solid rgba(255,255,255,.78);border-radius:999px;background:linear-gradient(135deg,rgba(255,255,255,.88),rgba(216,237,252,.78));color:#17334d;box-shadow:0 12px 32px rgba(16,48,76,.2),inset 0 1px 0 #fff;font:700 12px/1 'DM Sans',sans-serif;backdrop-filter:blur(18px) saturate(160%);-webkit-backdrop-filter:blur(18px) saturate(160%);cursor:pointer}
    .polaris-install-button.is-visible{display:inline-flex}
    .polaris-install-button svg{width:17px;height:17px;flex:none}
    .polaris-install-dialog{width:min(390px,calc(100% - 32px));padding:24px;border:1px solid rgba(255,255,255,.75);border-radius:22px;background:rgba(248,252,255,.94);color:#17334d;box-shadow:0 24px 70px rgba(8,28,48,.3);backdrop-filter:blur(24px) saturate(150%);-webkit-backdrop-filter:blur(24px) saturate(150%)}
    .polaris-install-dialog::backdrop{background:rgba(6,18,32,.48);backdrop-filter:blur(4px)}
    .polaris-install-dialog h2{margin:0 0 10px;font:800 21px/1.2 'Manrope',sans-serif}
    .polaris-install-dialog p,.polaris-install-dialog li{font:13px/1.7 'DM Sans',sans-serif;color:#425b72}
    .polaris-install-dialog ol{padding-left:20px}
    .polaris-install-dialog button{margin-top:12px;padding:10px 16px;border:0;border-radius:999px;background:#173f63;color:#fff;font-weight:700;cursor:pointer}
    @media(prefers-reduced-transparency:reduce){.polaris-install-button,.polaris-install-dialog{backdrop-filter:none;-webkit-backdrop-filter:none;background:#fff}}
  `;
  document.head.appendChild(style);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "polaris-install-button";
  button.setAttribute("aria-label","Install Polaris Guide as an app");
  button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5"/><path d="M5 17v3h14v-3"/></svg><span>Install Polaris</span>';
  document.body.appendChild(button);

  const dialog = document.createElement("dialog");
  dialog.className = "polaris-install-dialog";
  dialog.innerHTML = '<h2>Install Polaris Guide</h2><div class="polaris-install-copy"></div><form method="dialog"><button>Got it</button></form>';
  document.body.appendChild(dialog);

  const copy = dialog.querySelector(".polaris-install-copy");
  const showButton = () => button.classList.add("is-visible");
  const hideButton = () => button.classList.remove("is-visible");

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installPrompt = event;
    showButton();
  });

  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    hideButton();
  });

  if (isIOS) showButton();

  button.addEventListener("click", async () => {
    if (installPrompt) {
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null;
      hideButton();
      return;
    }

    if (isIOS) {
      copy.innerHTML = '<p>Add Polaris to your Home Screen to open it like a full-screen app:</p><ol><li>Tap the <strong>Share</strong> button in Safari.</li><li>Choose <strong>Add to Home Screen</strong>.</li><li>Keep <strong>Open as Web App</strong> enabled, then tap <strong>Add</strong>.</li></ol>';
    } else {
      copy.innerHTML = '<p>Your browser can install Polaris as an app. Open the browser menu and choose <strong>Install app</strong>, <strong>Install this site as an app</strong>, or <strong>Add to Home screen</strong>.</p>';
    }
    if (typeof dialog.showModal === "function") dialog.showModal();
    else alert(copy.textContent);
  });
})();
