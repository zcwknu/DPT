// Digital Palpation Technologies — site script (plain JS, no build step)
// ---------------------------------------------------------------------------
// 1) NEWSLETTER / CRM (carried over unchanged from the original site)
//    Sign-ups post to the existing Google Apps Script web app, which writes
//    to your Google Sheet. Same URL, same field names, same "source" tag.
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzhD-ScGMEiIMFA6eLSo-AM42gEXgNrxmXo1G2uAhKwhr45Xp53Uo0YWDwT9O5OcDuj/exec";

// 2) ADOPTION / PARTNER INQUIRY FORM
//    Sent by FormSubmit (https://formsubmit.co), a free service that needs no
//    account. The FIRST submission triggers a one-time activation email to the
//    address below: click "Activate Form" in it, and every inquiry after that
//    arrives in this inbox. To change the inbox, change the address.
const INQUIRY_EMAIL = "bmu@digitalpalpation.com";
const INQUIRY_FORM_ENDPOINT = "https://formsubmit.co/ajax/" + INQUIRY_EMAIL;
// ---------------------------------------------------------------------------

(function () {
  "use strict";

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  function makeStatus(form) {
    var status = form.querySelector(".form-status");
    var btn = form.querySelector('button[type="submit"]');
    var btnLabel = btn ? btn.querySelector(".btn__label") || btn : null;
    var defaultLabel = btnLabel ? btnLabel.textContent : "";
    return {
      set: function (msg, kind) {
        if (!status) return;
        status.textContent = msg || "";
        status.classList.remove("is-success", "is-error");
        if (kind) status.classList.add("is-" + kind);
      },
      loading: function (on) {
        if (!btn) return;
        btn.disabled = on;
        if (btnLabel) btnLabel.textContent = on ? "Sending…" : defaultLabel;
      },
    };
  }

  // ---- Newsletter (CRM) ----------------------------------------------------
  document.querySelectorAll("form[data-newsletter]").forEach(function (form) {
    var ui = makeStatus(form);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var firstName = (data.get("firstName") || "").toString().trim();
      var lastName = (data.get("lastName") || "").toString().trim();
      var email = (data.get("email") || "").toString().trim();

      if (!firstName || !lastName || !email) {
        ui.set("Please fill in all three fields.", "error");
        return;
      }
      if (!EMAIL_RE.test(email)) {
        ui.set("That email doesn't look right. Mind double-checking?", "error");
        return;
      }
      if (!APPS_SCRIPT_URL) {
        ui.set("Newsletter endpoint not configured yet.", "error");
        return;
      }

      ui.loading(true);
      ui.set("");

      // URL-encoded body so the Apps Script doesn't trigger a CORS preflight.
      var body = new URLSearchParams({
        firstName: firstName,
        lastName: lastName,
        email: email,
        source: "dpt-landing",
        ts: new Date().toISOString(),
      }).toString();

      fetch(APPS_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors", // Apps Script web apps don't return CORS headers; fire-and-forget
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body,
      })
        .then(function () {
          form.reset();
          ui.set("You're in. Thank you, we'll be in touch twice a year at most.", "success");
        })
        .catch(function () {
          ui.set("Something went wrong. Please try again or email us directly.", "error");
        })
        .finally(function () {
          ui.loading(false);
        });
    });
  });

  // ---- Adoption / partner inquiry -------------------------------------------
  var inquiry = document.getElementById("inquiry-form");
  if (inquiry) {
    var ui = makeStatus(inquiry);

    var boxes = inquiry.querySelectorAll("input[data-line]");
    var choices = document.getElementById("line-choices");
    var linesField = inquiry.querySelector('input[name="lines"]');

    // Preselect lines from the link, e.g. ?line=research or ?line=veterinary,research
    var param = (new URLSearchParams(window.location.search).get("line") || "").toLowerCase();
    param.split(",").forEach(function (l) {
      if (l === "clinical" || l === "human") l = "endocrinology";
      boxes.forEach(function (b) { if (b.getAttribute("data-line") === l.trim()) b.checked = true; });
    });
    boxes.forEach(function (b) {
      b.addEventListener("change", function () { if (choices) choices.classList.remove("is-invalid"); });
    });

    inquiry.addEventListener("submit", function (e) {
      e.preventDefault();
      ui.set("");

      var invalid = null;
      inquiry.querySelectorAll("[required]").forEach(function (el) {
        var bad = el.type === "email" ? !EMAIL_RE.test(el.value.trim()) : !el.value.trim();
        el.setAttribute("aria-invalid", bad ? "true" : "false");
        if (bad && !invalid) invalid = el;
      });
      var picked = [];
      boxes.forEach(function (b) { if (b.checked) picked.push(b.value); });
      if (!picked.length) {
        if (choices) choices.classList.add("is-invalid");
        ui.set("Please choose at least one: Endocrinology, Veterinary or Research.", "error");
        return;
      }
      linesField.value = picked.join(", ");
      if (invalid) {
        ui.set("Please complete the highlighted fields.", "error");
        invalid.focus();
        return;
      }
      if (inquiry.querySelector('input[name="_honey"]').value) return; // bot

      ui.loading(true);
      fetch(INQUIRY_FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(inquiry),
      })
        .then(function (res) {
          if (!res.ok) throw new Error("bad status");
          return res.json();
        })
        .then(function (json) {
          if (json && String(json.success) === "false") throw new Error(json.message || "rejected");
          inquiry.reset();
          ui.set("Thank you. Your inquiry is in and our team will be in touch soon.", "success");
        })
        .catch(function () {
          ui.set("We couldn't send that. Please try again, or email us directly.", "error");
        })
        .finally(function () {
          ui.loading(false);
        });
    });
  }
})();
