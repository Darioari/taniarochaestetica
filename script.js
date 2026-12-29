/* ==========================================================================
   Tânia Rocha Estética, Massoterapia e Terapias Orientais
   Interactive Single-Page Controller
   ========================================================================== */

const CONFIG = {
  // Preencha com o número no formato DDI+DDD+NUMERO (ex: "5521999999999")
  // para ativar o redirecionamento direto ao WhatsApp.
  whatsappNumber: "5521996711373",
  whatsappDisplay: "(21) 99671-1373",
  instagramUrl: "https://www.instagram.com/taniarochaestetica/",
  facebookUrl: "https://www.facebook.com/663198190455717",
  mapsUrl:
    "https://www.google.com/maps/place/T%C3%A2nia+Rocha+Est%C3%A9tica+Facial+e+Corporal/data=!4m2!3m1!1s0x0:0x37337bb2d2d55125"
};

/* Editorial guides content for the single-page reader modal */
const GUIDES = {
  ciatico: {
    tag: "Massoterapia & Dores · 3 min de leitura",
    title: "Dor ciática e tensão muscular: como a massoterapia e as terapias orientais ajudam",
    body: `
      <p>Desconfortos na região lombar que irradiam para o glúteo ou perna costumam gerar rigidez muscular, noites mal dormidas e limitação na rotina. Além da avaliação médica quando há dor aguda ou persistente, o cuidado manual integrativo pode oferecer alívio expressivo das tensões ao redor do nervo ciático.</p>
      <h3>Como atuam a massoterapia e a Medicina Oriental</h3>
      <ul>
        <li><strong>Liberação miofascial direcionada:</strong> reduz pontos de tensão e encurtamento muscular na lombar, glúteos e região do piriforme.</li>
        <li><strong>Estímulos energéticos e acupressão:</strong> visão da Medicina Oriental voltada ao fluxo equilibrado, relaxamento profundo e resposta calmante do sistema nervoso.</li>
        <li><strong>Alívio do estresse associado à dor:</strong> dores crônicas aumentam a tensão postural; desacelerar a mente ajuda o corpo a soltar a sobrecarga.</li>
      </ul>
      <h3>Quando procurar uma avaliação presencial</h3>
      <p>Se você sente peso nas costas, fisgadas ocasionais ou tensão acumulada no pescoço e ombros, uma sessão avaliativa permite definir o protocolo manual mais confortável e seguro para o seu momento.</p>
    `
  },
  acne: {
    tag: "Estética Facial · 3 min de leitura",
    title: "Pele acneica: rotina segura e o papel da limpeza de pele profissional",
    body: `
      <p>A pele acneica precisa de equilíbrio — nunca de agressão excessiva. Lavar demais ou espremer lesões em casa tende a piorar a inflamação, estimular ainda mais oleosidade e deixar marcas difíceis de suavizar.</p>
      <h3>Por que fazer limpeza de pele profissional</h3>
      <ul>
        <li><strong>Higienização e emoliência adequadas:</strong> preparam os poros para uma extração cuidadosa de cravos e milliuns sem lesionar a barreira cutânea.</li>
        <li><strong>Controle de oleosidade e ação calmante:</strong> máscaras e ativos específicos ajudam a acalmar a pele sensibilizada e devolvem viço natural.</li>
        <li><strong>Acompanhamento contínuo:</strong> permite ajustar a frequência das sessões e orientar cuidados simples para o dia a dia.</li>
      </ul>
      <h3>Dica de ouro para o cotidiano</h3>
      <p>Use proteção solar adequada ao seu tipo de pele todos os dias e evite misturar ácidos fortes sem orientação profissional. No espaço Tânia Rocha, cada limpeza de pele também inclui hidratação, nutrição e massagem revigorante.</p>
    `
  },
  rejuvenescimento: {
    tag: "Estética Integrada · 3 min de leitura",
    title: "Fios de sustentação não invasivos e jato de plasma: o que saber antes",
    body: `
      <p>Quem busca firmeza facial, viço e suavização de linhas finas nem sempre deseja procedimentos invasivos. Hoje, recursos estéticos de alta precisão oferecem resultados progressivos com foco na naturalidade da expressão.</p>
      <h3>Diferenças entre os protocolos</h3>
      <ul>
        <li><strong>Fios de sustentação não invasivos:</strong> técnica sem agulhas que favorece firmeza, hidratação intensa e efeito lifting suave respeitando o movimento natural do rosto.</li>
        <li><strong>Jato de plasma:</strong> recurso estético pontual voltado à revitalização cutânea, suavização de linhas e melhora da aparência de regiões delicadas como pescoço e colo.</li>
        <li><strong>Associação inteligente:</strong> quando combinados com limpeza de pele e peeling de diamante, o preparo cutâneo potencializa a luminosidade e a textura.</li>
      </ul>
      <h3>Avaliação individualizada</h3>
      <p>Antes de iniciar qualquer protocolo, realizamos uma conversa acolhedora para entender seu histórico, sensibilidade da pele e objetivos reais.</p>
    `
  }
};

/* Testimonials / Client Highlights (grounded in public Instagram/Google channels) */
const TESTIMONIALS = [
  {
    text: "“Atendimento extremamente acolhedor e cuidadoso. Saí da sessão com o corpo muito mais leve, menos tensão nas costas e uma sensação real de paz.”",
    author: "Destaque em Massoterapia & Alívio de Dores",
    source: "Avaliações e relatos públicos · Instagram @taniarochaestetica"
  },
  {
    text: "“A limpeza de pele é feita com muita delicadeza, calma e atenção aos detalhes. A pele sai limpa, hidratada e com brilho saudável.”",
    author: "Destaque em Limpeza de Pele Profunda",
    source: "Destaques de Opiniões · @taniarochaestetica"
  },
  {
    text: "“Mais do que estética, é um momento de cuidado físico e mental no coração do Grajaú. Ambiente tranquilo, limpo e atendimento sem pressa.”",
    author: "Destaque em Estética Integrada",
    source: "Perfil no Google Maps · Praça Edmundo Rego, Grajaú"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initHeroSlider();
  initTabs();
  initServiceFilter();
  initTestimonials();
  initFaq();
  initScrollReveal();
  initModals();
  initQuickFooterForm();
});

/* Sticky header & mobile menu */
function initHeader() {
  const header = document.getElementById("header");
  const toggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 18);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (toggle && mobileMenu) {
    toggle.addEventListener("click", () => {
      const open = mobileMenu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });

    mobileMenu.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        mobileMenu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Active section highlight */
  const navLinks = document.querySelectorAll(".nav__link");
  const sections = [...navLinks]
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 260) {
          navLinks.forEach((link) => link.classList.remove("is-active"));
          return;
        }
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
    window.addEventListener(
      "scroll",
      () => {
        if (window.scrollY < 260) {
          navLinks.forEach((link) => link.classList.remove("is-active"));
        }
      },
      { passive: true }
    );
  }
}

/* Hero carousel */
function initHeroSlider() {
  const slides = document.querySelectorAll(".hero__slide");
  const dots = document.querySelectorAll(".slider-dot");
  const prevBtn = document.getElementById("hero-prev");
  const nextBtn = document.getElementById("hero-next");
  if (!slides.length) return;

  let index = 0;
  let timer;

  const show = (nextIndex) => {
    index = (nextIndex + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("is-active", i === index));
    dots.forEach((d, i) => {
      d.classList.toggle("is-active", i === index);
      d.setAttribute("aria-current", i === index ? "true" : "false");
    });
  };

  const resetTimer = () => {
    clearInterval(timer);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer = setInterval(() => show(index + 1), 6500);
    }
  };

  prevBtn?.addEventListener("click", () => {
    show(index - 1);
    resetTimer();
  });
  nextBtn?.addEventListener("click", () => {
    show(index + 1);
    resetTimer();
  });
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      show(i);
      resetTimer();
    });
  });

  show(0);
  resetTimer();
}

/* About / Care Overview tabs */
function initTabs() {
  const tabBtns = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");
  if (!tabBtns.length) return;

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      panels.forEach((p) => {
        p.classList.toggle("is-active", p.id === `tab-${target}`);
      });
    });
  });
}

/* Service category filters */
function initServiceFilter() {
  const pills = document.querySelectorAll(".filter-pill");
  const cards = document.querySelectorAll(".service-card");
  if (!pills.length) return;

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const filter = pill.dataset.filter;
      pills.forEach((p) => p.classList.toggle("is-active", p === pill));
      cards.forEach((card) => {
        const match = filter === "todos" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
}

/* Testimonials carousel (auto-advance every 3000ms) */
function initTestimonials() {
  const card = document.querySelector(".quote-card");
  const textEl = document.getElementById("quote-text");
  const authorEl = document.getElementById("quote-author");
  const sourceEl = document.getElementById("quote-source");
  const prev = document.getElementById("quote-prev");
  const next = document.getElementById("quote-next");
  if (!textEl || !TESTIMONIALS.length) return;

  let idx = 0;
  let timer;

  const render = (animate = false) => {
    const item = TESTIMONIALS[idx];
    if (animate && card) {
      card.classList.add("is-switching");
      setTimeout(() => {
        textEl.textContent = item.text;
        authorEl.textContent = item.author;
        sourceEl.textContent = item.source;
        card.classList.remove("is-switching");
      }, 160);
    } else {
      textEl.textContent = item.text;
      authorEl.textContent = item.author;
      sourceEl.textContent = item.source;
    }
  };

  const resetTimer = () => {
    clearInterval(timer);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer = setInterval(() => {
        idx = (idx + 1) % TESTIMONIALS.length;
        render(true);
      }, 3000);
    }
  };

  prev?.addEventListener("click", () => {
    idx = (idx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
    render(true);
    resetTimer();
  });
  next?.addEventListener("click", () => {
    idx = (idx + 1) % TESTIMONIALS.length;
    render(true);
    resetTimer();
  });

  card?.addEventListener("mouseenter", () => clearInterval(timer));
  card?.addEventListener("mouseleave", resetTimer);

  render(false);
  resetTimer();
}

/* FAQ Accordion */
function initFaq() {
  const items = document.querySelectorAll(".faq-item");
  items.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    trigger?.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      items.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });
}

/* Scroll reveal */
function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
  );
  targets.forEach((el) => io.observe(el));
}

/* Toast helper */
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("is-visible");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("is-visible"), 3400);
}

/* Scheduling & Guide Reader Modals */
function initModals() {
  const scheduleModal = document.getElementById("agendamento-modal");
  const guideModal = document.getElementById("guia-modal");
  const serviceSelect = document.getElementById("ag-servico");
  const bookingForm = document.getElementById("agendamento-form");
  const copyMsgBtn = document.getElementById("btn-copy-message");

  const guideServiceMap = {
    ciatico: "Massoterapia e Alívio de Dores",
    acne: "Tratamento para Pele Acneica",
    rejuvenescimento: "Fios de Sustentação Não Invasivos"
  };

  const openModal = (modal) => {
    if (!modal) return;
    document.querySelectorAll(".modal.is-open").forEach((m) => {
      if (m !== modal) m.classList.remove("is-open");
    });
    modal.classList.add("is-open");
    document.body.classList.add("modal-open");
  };

  const closeModal = (modal) => {
    if (!modal) return;
    modal.classList.remove("is-open");
    if (!document.querySelector(".modal.is-open")) {
      document.body.classList.remove("modal-open");
    }
  };

  /* Open scheduling modal from any CTA with [data-open-schedule] */
  document.querySelectorAll("[data-open-schedule]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const preset = btn.dataset.service;
      if (preset && serviceSelect) {
        const option = [...serviceSelect.options].find(
          (opt) => opt.value.toLowerCase() === preset.toLowerCase()
        );
        if (option) serviceSelect.value = option.value;
      }
      openModal(scheduleModal);
    });
  });

  /* Open guide reader modal */
  document.querySelectorAll("[data-open-guide]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const key = btn.dataset.openGuide;
      const guide = GUIDES[key];
      if (!guide || !guideModal) return;
      document.getElementById("guia-tag").textContent = guide.tag;
      document.getElementById("guia-title").textContent = guide.title;
      document.getElementById("guia-body").innerHTML = guide.body;
      const cta = guideModal.querySelector("[data-open-schedule]");
      if (cta && guideServiceMap[key]) {
        cta.dataset.service = guideServiceMap[key];
      }
      openModal(guideModal);
    });
  });

  /* Close handlers */
  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => {
      closeModal(scheduleModal);
      closeModal(guideModal);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal(scheduleModal);
      closeModal(guideModal);
    }
  });

  /* Build formatted message for WhatsApp (Dra. Tânia) */
  const buildMessageLines = () => {
    const nome = document.getElementById("ag-nome")?.value.trim() || "Não informado";
    const servico = serviceSelect?.value || "Avaliação Integrada";
    const periodo = document.getElementById("ag-periodo")?.value || "A combinar";
    const obs = document.getElementById("ag-obs")?.value.trim();

    const lines = [
      "Olá, Dra. Tânia! Vim pelo site e gostaria de agendar uma sessão.",
      `*Nome:* ${nome}`,
      "*Tratamento:*",
      servico,
      `*Período preferido:* ${periodo}`
    ];
    if (obs) {
      lines.push(`*Observação:* ${obs}`);
    }
    return lines;
  };

  /* Form submit -> WhatsApp da Dra. Tânia (api.whatsapp.com preserva quebras de linha %0A) */
  bookingForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const lines = buildMessageLines();
    const encodedText = lines.map((line) => encodeURIComponent(line)).join("%0A");
    const url = `https://api.whatsapp.com/send?phone=${CONFIG.whatsappNumber}&text=${encodedText}`;
    window.open(url, "_blank", "noopener,noreferrer");
    closeModal(scheduleModal);
    showToast("Abrindo o WhatsApp da Dra. Tânia...");
  });

  copyMsgBtn?.addEventListener("click", async () => {
    const plain = buildMessageLines().join("\n").replace(/\*/g, "");
    try {
      await navigator.clipboard.writeText(plain);
      showToast("Mensagem copiada! Pronto para colar no WhatsApp da Dra. Tânia.");
    } catch {
      showToast("Selecione e copie sua mensagem para enviar no WhatsApp.");
    }
  });
}

/* Footer quick input opens scheduling modal pre-filled */
function initQuickFooterForm() {
  const form = document.getElementById("footer-quick-form");
  const input = document.getElementById("footer-quick-input");
  const obs = document.getElementById("ag-obs");
  const modal = document.getElementById("agendamento-modal");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (input?.value.trim() && obs) {
      obs.value = input.value.trim();
    }
    if (modal) {
      modal.classList.add("is-open");
      document.body.classList.add("modal-open");
    }
  });
}
