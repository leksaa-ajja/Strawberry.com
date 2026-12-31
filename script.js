(() => {
  const config = window.KIRA_SITE_CONFIG || {};
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");

  menuButton?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
  });

  nav?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton?.setAttribute("aria-expanded", "false");
      if (menuButton) menuButton.textContent = "☰";
    });
  });

  document.querySelectorAll(".invite-link").forEach(link => {
    if (config.inviteUrl) link.href = config.inviteUrl;
    else {
      link.classList.add("no-link");
      link.setAttribute("aria-label", "Official invite link has not been configured yet");
      link.addEventListener("click", event => event.preventDefault());
    }
  });

  document.querySelectorAll(".support-link").forEach(link => {
    if (config.supportUrl) link.href = config.supportUrl;
    else {
      link.classList.add("no-link");
      link.setAttribute("aria-label", "Official support link has not been configured yet");
      link.addEventListener("click", event => event.preventDefault());
    }
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(item => observer.observe(item));
  } else {
    items.forEach(item => item.classList.add("visible"));
  }
})();