(function () {
  var script = document.currentScript || (function () {
    var scripts = document.getElementsByTagName("script");
    return scripts[scripts.length - 1];
  })();

  var integrationId = script && script.getAttribute("data-integration-id");
  var authId = script && script.getAttribute("data-auth-id");
  var apiBase = script && script.src ? new URL(script.src).origin : window.location.origin;
  var config = {
    primaryColor: "#4f46e5",
    buttonText: "Give Feedback",
    popupTitle: "How was your experience?",
    popupDescription: "Share your feedback with us.",
    position: "bottom-right",
    showDesktopButton: true
  };

  function escapeText(value) {
    return String(value || "").replace(/[&<>"']/g, function (char) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char];
    });
  }

  function ensureStyles() {
    if (document.getElementById("ezyfb-styles")) return;
    var style = document.createElement("style");
    style.id = "ezyfb-styles";
    style.textContent =
      ".ezyfb-overlay,.ezyfb-overlay *,.ezyfb-launcher{box-sizing:border-box!important;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif!important;letter-spacing:normal!important;text-transform:none!important;text-shadow:none!important}" +
      ".ezyfb-overlay{all:initial!important;position:fixed!important;top:0!important;right:0!important;bottom:0!important;left:0!important;width:100vw!important;height:100vh!important;background:rgba(15,23,42,.45)!important;z-index:2147483000!important;display:flex!important;padding:18px!important;box-sizing:border-box!important;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif!important;overflow:auto!important}" +
      ".ezyfb-overlay.ezyfb-center{align-items:center!important;justify-content:center!important}" +
      ".ezyfb-overlay.ezyfb-bottom-right{align-items:flex-end!important;justify-content:flex-end!important}" +
      ".ezyfb-overlay.ezyfb-bottom-left{align-items:flex-end!important;justify-content:flex-start!important}" +
      ".ezyfb-overlay.ezyfb-top-right{align-items:flex-start!important;justify-content:flex-end!important}" +
      ".ezyfb-overlay.ezyfb-top-left{align-items:flex-start!important;justify-content:flex-start!important}" +
      ".ezyfb-launcher{all:initial!important;appearance:none!important;-webkit-appearance:none!important;position:fixed!important;z-index:2147482999!important;border:0!important;border-radius:999px!important;color:#fff!important;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif!important;font-size:14px!important;font-weight:700!important;line-height:1!important;padding:14px 18px!important;cursor:pointer!important;box-shadow:0 16px 40px rgba(15,23,42,.22)!important;outline:none!important;transition:transform .15s,box-shadow .15s,opacity .15s!important}" +
      ".ezyfb-launcher:hover{transform:translateY(-1px)!important;box-shadow:0 18px 48px rgba(15,23,42,.26)!important}" +
      ".ezyfb-launcher:focus,.ezyfb-launcher:active{outline:none!important;box-shadow:0 16px 40px rgba(15,23,42,.22)!important}" +
      ".ezyfb-launcher.ezyfb-bottom-right{right:22px!important;bottom:22px!important}" +
      ".ezyfb-launcher.ezyfb-bottom-left{left:22px!important;bottom:22px!important}" +
      ".ezyfb-launcher.ezyfb-top-right{right:22px!important;top:22px!important}" +
      ".ezyfb-launcher.ezyfb-top-left{left:22px!important;top:22px!important}" +
      ".ezyfb-launcher.ezyfb-center{right:22px!important;bottom:22px!important}" +
      ".ezyfb-card{all:initial!important;display:block!important;position:relative!important;width:min(390px,calc(100vw - 36px))!important;max-width:390px!important;height:auto!important;min-height:0!important;max-height:calc(100vh - 36px)!important;background:#fff!important;border:1px solid #e2e8f0!important;border-radius:14px!important;box-shadow:0 24px 80px rgba(15,23,42,.22)!important;padding:20px!important;box-sizing:border-box!important;color:#0f172a!important;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif!important;overflow:auto!important}" +
      ".ezyfb-head{display:flex!important;align-items:flex-start!important;justify-content:space-between!important;gap:14px!important;width:100%!important}" +
      ".ezyfb-head>div{min-width:0!important;display:block!important}" +
      ".ezyfb-title{display:block!important;font-size:18px!important;font-weight:700!important;line-height:1.25!important;margin:0!important;padding:0!important;color:#0f172a!important;text-align:left!important}" +
      ".ezyfb-desc{display:block!important;font-size:14px!important;font-weight:400!important;line-height:1.4!important;color:#64748b!important;margin:6px 0 0!important;padding:0!important;text-align:left!important}" +
      ".ezyfb-close{all:initial!important;appearance:none!important;-webkit-appearance:none!important;border:0!important;background:#f1f5f9!important;color:#475569!important;border-radius:999px!important;width:34px!important;height:34px!important;min-width:34px!important;cursor:pointer!important;font-size:18px!important;line-height:1!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;padding:0!important;margin:0!important;outline:none!important;box-shadow:none!important;transition:background .15s,color .15s!important;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif!important}" +
      ".ezyfb-close:hover{background:#e2e8f0!important;color:#0f172a!important}" +
      ".ezyfb-close:focus,.ezyfb-close:active{outline:none!important;box-shadow:none!important;background:#e2e8f0!important;color:#0f172a!important}" +
      ".ezyfb-stars{display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;margin:18px 0 14px!important;padding:0!important;width:100%!important}" +
      ".ezyfb-star{all:initial!important;appearance:none!important;-webkit-appearance:none!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;width:36px!important;height:36px!important;border:0!important;background:transparent!important;color:#cbd5e1!important;font-size:34px!important;font-weight:400!important;cursor:pointer!important;line-height:1!important;padding:0!important;margin:0!important;border-radius:0!important;outline:none!important;box-shadow:none!important;-webkit-tap-highlight-color:transparent!important;transition:color .15s,transform .15s!important;font-family:Arial,sans-serif!important}" +
      ".ezyfb-star:hover{color:#f59e0b!important;transform:translateY(-1px)!important}" +
      ".ezyfb-star:focus,.ezyfb-star:active{background:transparent!important;color:#cbd5e1!important;outline:none!important;box-shadow:none!important}" +
      ".ezyfb-star.ezyfb-active,.ezyfb-star.ezyfb-active:focus,.ezyfb-star.ezyfb-active:active{background:transparent!important;color:#f59e0b!important;outline:none!important;box-shadow:none!important}" +
      ".ezyfb-textarea{all:initial!important;display:block!important;width:100%!important;height:100px!important;min-height:100px!important;max-height:150px!important;border:1px solid #e2e8f0!important;border-radius:10px!important;padding:12px!important;font-size:14px!important;font-weight:400!important;line-height:1.35!important;box-sizing:border-box!important;resize:vertical!important;outline:none!important;color:#0f172a!important;background:#fff!important;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,'Liberation Mono','Courier New',monospace!important}" +
      ".ezyfb-textarea:focus{border-color:#c7d2fe!important;box-shadow:0 0 0 3px rgba(79,70,229,.12)!important}" +
      ".ezyfb-submit{all:initial!important;display:flex!important;align-items:center!important;justify-content:center!important;width:100%!important;height:42px!important;min-height:42px!important;margin:14px 0 0!important;border:0!important;border-radius:10px!important;background:#4f46e5!important;color:#fff!important;font-weight:700!important;font-size:14px!important;line-height:1.2!important;padding:0 14px!important;cursor:pointer!important;text-align:center!important;box-sizing:border-box!important;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif!important;visibility:visible!important;opacity:1!important}" +
      ".ezyfb-submit:disabled{opacity:.7!important;cursor:not-allowed!important}" +
      ".ezyfb-error{display:block!important;font-size:13px!important;line-height:1.4!important;color:#ef4444!important;margin-top:8px!important;min-height:0!important;padding:0!important}" +
      ".ezyfb-success{min-height:318px!important;text-align:center!important;padding:24px 8px!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;box-sizing:border-box!important}" +
      ".ezyfb-success-icon{width:58px!important;height:58px!important;border-radius:999px!important;background:#dcfce7!important;color:#16a34a!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;font-size:32px!important;font-weight:800!important;margin-bottom:18px!important;box-shadow:0 0 0 8px rgba(34,197,94,.12)!important}" +
      ".ezyfb-success h3{margin:0!important;color:#0f172a!important;font-size:20px!important;line-height:1.3!important;font-weight:700!important}" +
      ".ezyfb-success p{color:#64748b!important;font-size:14px!important;line-height:1.5!important;margin:8px auto 22px!important;max-width:270px!important}" +
      ".ezyfb-success .ezyfb-submit{max-width:220px!important;margin-top:0!important}" +
      "@media(max-width:640px){.ezyfb-launcher{display:none!important}.ezyfb-overlay{align-items:flex-end!important;justify-content:center!important;padding:0!important;background:rgba(15,23,42,.45)!important}.ezyfb-card{width:100vw!important;max-width:none!important;max-height:calc(100vh - 24px)!important;border-radius:18px 18px 0 0!important;border-bottom:0!important;padding:18px!important}.ezyfb-star{font-size:34px!important;width:36px!important;height:36px!important}.ezyfb-textarea{height:98px!important;min-height:98px!important}.ezyfb-submit{height:42px!important;min-height:42px!important}}";
    document.head.appendChild(style);
  }

  function closePopup() {
    var overlay = document.querySelector(".ezyfb-overlay");
    if (overlay) overlay.remove();
  }

  function detectDevice() {
    return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ? "mobile" : "desktop";
  }

  function getBrowser() {
    var ua = navigator.userAgent;
    if (ua.indexOf("Chrome") > -1) return "Chrome";
    if (ua.indexOf("Firefox") > -1) return "Firefox";
    if (ua.indexOf("Safari") > -1) return "Safari";
    if (ua.indexOf("Edg") > -1) return "Edge";
    return "Unknown";
  }

  function isDesktop() {
    return !/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) && window.matchMedia("(min-width: 641px)").matches;
  }

  function renderDesktopButton() {
    ensureStyles();
    if (!integrationId || config.showDesktopButton === false || !isDesktop()) return;
    if (document.querySelector(".ezyfb-launcher")) return;
    if (!document.body) {
      document.addEventListener("DOMContentLoaded", renderDesktopButton, { once: true });
      return;
    }

    var launcher = document.createElement("button");
    launcher.type = "button";
    launcher.className = "ezyfb-launcher ezyfb-" + (config.position || "bottom-right");
    launcher.textContent = config.buttonText || "Give Feedback";
    launcher.style.setProperty("background-color", config.primaryColor || "#4f46e5", "important");
    launcher.onclick = function () {
      window.InitiateFeedback();
    };
    document.body.appendChild(launcher);
  }

  function renderPopup(params) {
    ensureStyles();
    closePopup();
    var rating = 0;
    var overlay = document.createElement("div");
    overlay.className = "ezyfb-overlay ezyfb-bottom-right";
    overlay.innerHTML =
      '<div class="ezyfb-card" role="dialog" aria-modal="true">' +
      '<div class="ezyfb-head"><div><h2 class="ezyfb-title">' + escapeText(config.popupTitle) + '</h2><p class="ezyfb-desc">' + escapeText(config.popupDescription) + '</p></div><button class="ezyfb-close" type="button" aria-label="Close">&times;</button></div>' +
      '<div class="ezyfb-stars" aria-label="Rating">' +
      [1, 2, 3, 4, 5].map(function (value) { return '<button type="button" class="ezyfb-star" data-rating="' + value + '" aria-label="' + value + ' stars">&#9733;</button>'; }).join("") +
      '</div>' +
      '<textarea class="ezyfb-textarea" maxlength="500" placeholder="Tell us what worked or what could be better"></textarea>' +
      '<button class="ezyfb-submit" type="button">' + escapeText(config.buttonText || "Submit Feedback") + '</button>' +
      '<div class="ezyfb-error"></div>' +
      '</div>';
    document.body.appendChild(overlay);

    var stars = Array.prototype.slice.call(overlay.querySelectorAll(".ezyfb-star"));
    var submit = overlay.querySelector(".ezyfb-submit");
    var textarea = overlay.querySelector(".ezyfb-textarea");
    var error = overlay.querySelector(".ezyfb-error");
    submit.style.setProperty("background-color", config.primaryColor || "#4f46e5", "important");

    overlay.querySelector(".ezyfb-close").onclick = closePopup;
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) closePopup();
    });

    stars.forEach(function (star) {
      star.onclick = function () {
        rating = Number(star.getAttribute("data-rating"));
        stars.forEach(function (item) {
          item.classList.toggle("ezyfb-active", Number(item.getAttribute("data-rating")) <= rating);
        });
      };
    });

    submit.onclick = function () {
      if (!integrationId || !authId) {
        error.textContent = "Feedback widget is missing credentials.";
        return;
      }
      if (!rating) {
        error.textContent = "Please select a rating.";
        return;
      }
      error.textContent = "";
      submit.disabled = true;
      submit.textContent = "Submitting...";
      fetch(apiBase + "/api/feedback/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          integrationId: integrationId,
          authId: authId,
          rating: rating,
          message: textarea.value,
          name: params.name || "",
          userId: params.userId || "",
          extraParam1: params.extraParam1 || "",
          extraParam2: params.extraParam2 || "",
          pageUrl: window.location.href,
          deviceType: detectDevice(),
          browser: getBrowser()
        })
      }).then(function (response) {
        return response.json().then(function (data) {
          if (!response.ok || !data.success) throw new Error(data.message || "Unable to submit feedback");
          overlay.querySelector(".ezyfb-card").innerHTML = '<div class="ezyfb-success"><div class="ezyfb-success-icon" aria-hidden="true">&#10003;</div><h3>Thank you for your feedback!</h3><p>Your response has been submitted successfully.</p><button class="ezyfb-submit" type="button">Close</button></div>';
          overlay.querySelector(".ezyfb-submit").style.setProperty("background-color", config.primaryColor || "#4f46e5", "important");
          overlay.querySelector(".ezyfb-submit").onclick = closePopup;
        });
      }).catch(function (err) {
        submit.disabled = false;
        submit.textContent = config.buttonText || "Submit Feedback";
        error.textContent = err.message || "Unable to submit feedback";
      });
    };
  }

  window.InitiateFeedback = function (params) {
    renderPopup(params || {});
  };

  if (integrationId) {
    fetch(apiBase + "/api/integrations/detail?integrationId=" + encodeURIComponent(integrationId))
      .then(function (response) { return response.ok ? response.json() : null; })
      .then(function (result) {
        if (result && result.success && result.data) config = Object.assign(config, result.data);
        renderDesktopButton();
      })
      .catch(function () {
        renderDesktopButton();
      });
  }
})();
