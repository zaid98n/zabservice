const FORM_ENDPOINT = "https://formsubmit.co/ajax/bobparker9801@gmail.com";

(() => {
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const form = document.getElementById("updates-form");
  const statusEl = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn");

  if (header && navToggle && navMenu) {
    const closeMenu = () => {
      header.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = header.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", (event) => {
      if (header.classList.contains("nav-open") && !header.contains(event.target)) {
        closeMenu();
      }
    });
  }

  if (form && statusEl && submitBtn) {
    const showStatus = (message, type) => {
      statusEl.textContent = message;
      statusEl.className = `form-status is-visible ${type === "error" ? "is-error" : "is-success"}`;
    };

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const nameInput = form.elements.namedItem("name");
      const emailInput = form.elements.namedItem("email");
      const name = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";

      if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showStatus("Please enter both your name and a valid email address.", "error");
        return;
      }

      if (window.location.protocol === "file:") {
        showStatus("Open this page through a web server (http:// or https://) to submit the form.", "error");
        return;
      }

      submitBtn.disabled = true;
      const originalText = submitBtn.textContent;
      submitBtn.textContent = "Sending...";

      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            _subject: "New ZabService Updates Request",
          }),
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok || data.success === false || data.success === "false") {
          throw new Error(data.message || `Request failed with status ${response.status}`);
        }

        showStatus(`Thanks, ${name}! We have received your details and will contact you soon.`, "success");
        form.reset();
      } catch (_err) {
        showStatus("Could not send your request right now. Please try again in a moment.", "error");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }
})();
