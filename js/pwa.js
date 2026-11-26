/* Install and offline support for the geometry book. */
(function () {
  "use strict";

  var installBtn = document.getElementById("installBtn");
  var installDialog = document.getElementById("installDialog");
  var installMessage = document.getElementById("installMessage");
  var installSteps = document.getElementById("installSteps");
  var closeInstall = document.getElementById("closeInstall");
  var deferredPrompt = null;

  function isStandalone() {
    return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }

  function updateInstallButton() {
    if (!installBtn) return;
    installBtn.hidden = isStandalone();
    installBtn.textContent = deferredPrompt ? "Install කරන්න" : "ඇප් එක";
  }

  function showInstallHelp() {
    if (!installDialog) return;
    var ua = navigator.userAgent || "";
    var iOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    var android = /Android/i.test(ua);

    if (iOS) {
      installMessage.textContent = "Safari බ්‍රවුසරය තුළින් ඔබගේ home screen එකට එකතු කරන්න:";
      installSteps.innerHTML = "<li>Safari වම් පස Share (Share) බටනය තට්ටු කරන්න.</li><li>“Add to Home Screen” තෝරන්න.</li><li>“Add” ඔබන්න.</li>";
    } else if (android) {
      installMessage.textContent = "Chrome බ්‍රවුසරය තුළින් ඔබගේ දුරකථනයට install කරන්න:";
      installSteps.innerHTML = "<li>වම් පස Menu (⋮) බටනය තට්ටු කරන්න.</li><li>“Install app” හෝ “Add to Home screen” තෝරන්න.</li><li>“Install” ඔබන්න.</li>";
    } else {
      installMessage.textContent = "Desktop බ්‍රවුසරය තුළින් app එක install කරන්න:";
      installSteps.innerHTML = "<li>Chrome හෝ Edge address bar එකේ install ලකුණ තට්ටු කරන්න.</li><li>එහි නොමැති නම් Menu (⋮) → “Install app” තෝරන්න.</li><li>Install සඳහා තහවුරු කරන්න.</li>";
    }

    if (typeof installDialog.showModal === "function") {
      installDialog.showModal();
    } else {
      installDialog.setAttribute("open", "");
    }
  }

  async function triggerInstall() {
    if (!deferredPrompt) {
      showInstallHelp();
      return;
    }
    try {
      await deferredPrompt.prompt();
      await deferredPrompt.userChoice;
    } catch (error) {
      showInstallHelp();
    } finally {
      deferredPrompt = null;
      updateInstallButton();
    }
  }

  if (installBtn) installBtn.addEventListener("click", triggerInstall);
  if (closeInstall) closeInstall.addEventListener("click", function () { installDialog.close(); });
  if (installDialog) {
    installDialog.addEventListener("click", function (event) {
      if (event.target === installDialog) installDialog.close();
    });
  }

  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    deferredPrompt = event;
    updateInstallButton();
  });

  window.addEventListener("appinstalled", function () {
    deferredPrompt = null;
    updateInstallButton();
  });

  updateInstallButton();

  if ("serviceWorker" in navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").catch(function () {
        /* The book still works normally when service workers are unavailable. */
      });
    });
  }
})();
