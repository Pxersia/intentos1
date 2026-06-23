// ============================================
// CONECTAMENTE — Interacciones de frontend (simulación visual, sin backend)
// ============================================

(function () {
  "use strict";

  /* ---------- Tema claro / oscuro ---------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");

  function applyStoredTheme() {
    const stored = window.__cm_theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    root.classList.toggle("dark", stored === "dark");
  }
  applyStoredTheme();

  themeToggle?.addEventListener("click", () => {
    const isDark = root.classList.toggle("dark");
    window.__cm_theme = isDark ? "dark" : "light";
  });

  /* ---------- Menú móvil ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("mobile-open");
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ---------- Chatbot flotante (simulado) ---------- */
  const chatFab = document.getElementById("chatFab");
  const chatWindow = document.getElementById("chatWindow");
  const chatBody = document.getElementById("chatBody");
  const chatQuickWrap = document.getElementById("chatQuick");

  const botFlow = {
    start: {
      bot: "Hola, soy Mente, tu asistente de bienvenida. Antes de empezar, ¿qué te gustaría hacer hoy?",
      options: [
        { label: "Quiero hablar con alguien", next: "deriva" },
        { label: "Solo quiero explorar", next: "explorar" },
        { label: "Necesito ayuda urgente", next: "urgente" },
      ],
    },
    deriva: {
      bot: "Entiendo. Puedo ayudarte a encontrar entre terapia, coaching o mentoría según lo que necesites. ¿Te gustaría hacer un cuestionario breve de 5 minutos?",
      options: [
        { label: "Sí, hagámoslo", next: "fin_deriva" },
        { label: "Prefiero ver el directorio", next: "fin_directorio" },
      ],
    },
    explorar: {
      bot: "Perfecto. Te recomiendo comenzar por el Explorador de emociones o el Botiquín de primeros auxilios emocionales, ambos son gratuitos.",
      options: [
        { label: "Ver explorador de emociones", next: "fin_explorar" },
        { label: "Ver recursos gratuitos", next: "fin_recursos" },
      ],
    },
    urgente: {
      bot: "Lamento que estés pasando por un momento difícil. Si esto es una emergencia o estás en riesgo, por favor contacta a una línea de ayuda local o a los servicios de emergencia de tu país ahora mismo. Aquí también puedo conectarte con un profesional lo antes posible.",
      options: [{ label: "Ver profesionales disponibles ahora", next: "fin_directorio" }],
    },
    fin_deriva: { bot: "Genial, te llevaría al cuestionario de derivación. (Demo visual: esta sección se conecta en la página de filtro de derivación)." , options: [] },
    fin_directorio: { bot: "Te mostraría el directorio de profesionales filtrado según tu necesidad. (Demo visual)." , options: [] },
    fin_explorar: { bot: "Aquí verías a los ocho personajes emocionales con recursos para cada uno. (Demo visual)." , options: [] },
    fin_recursos: { bot: "Te mostraría los recursos gratuitos de la semana. (Demo visual)." , options: [] },
  };

  function openChat() {
    chatWindow.classList.add("open");
    chatFab.setAttribute("aria-expanded", "true");
    if (!chatBody.dataset.started) {
      chatBody.dataset.started = "true";
      renderBotStep("start");
    }
  }
  function closeChat() {
    chatWindow.classList.remove("open");
    chatFab.setAttribute("aria-expanded", "false");
  }
  chatFab?.addEventListener("click", () => {
    chatWindow.classList.contains("open") ? closeChat() : openChat();
  });

  function appendMsg(text, who) {
    const div = document.createElement("div");
    div.className = "msg " + who;
    div.textContent = text;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function renderBotStep(stepKey) {
    const step = botFlow[stepKey];
    if (!step) return;
    appendMsg(step.bot, "bot");
    chatQuickWrap.innerHTML = "";
    step.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.textContent = opt.label;
      btn.addEventListener("click", () => {
        appendMsg(opt.label, "user");
        chatQuickWrap.innerHTML = "";
        setTimeout(() => renderBotStep(opt.next), 380);
      });
      chatQuickWrap.appendChild(btn);
    });
    if (step.options.length === 0) {
      const btn = document.createElement("button");
      btn.textContent = "Volver al inicio";
      btn.addEventListener("click", () => {
        chatQuickWrap.innerHTML = "";
        setTimeout(() => renderBotStep("start"), 200);
      });
      chatQuickWrap.appendChild(btn);
    }
  }

  /* ---------- Header: sombra al hacer scroll ---------- */
  const header = document.querySelector(".site-header");
  window.addEventListener("scroll", () => {
    header?.classList.toggle("scrolled", window.scrollY > 8);
  }, { passive: true });
})();
