(() => {
  const header = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const mobileNav = document.getElementById("mobileNav");
  const filterButtons = Array.from(document.querySelectorAll(".filter-pill"));
  const creativeCards = Array.from(document.querySelectorAll(".creative-card"));
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const contactForm = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const formStatus = document.getElementById("formStatus");
  const TARGET_EMAIL = "errol.fuentes25@gmail.com";
  const WEB3FORMS_ACCESS_KEY = "4729020e-fdf6-4d50-8af5-78088baa2c4d";

  // Modal elements
  const modal = document.getElementById("creativeModal");
  const modalClose = document.getElementById("modalClose");
  const modalPreview = document.getElementById("modalPreview");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalSpecs = document.getElementById("modalSpecs");
  const modalCta = document.getElementById("modalCta");
  const modalExternalLink = document.getElementById("modalExternalLink");
  const modalExternalLabel = document.getElementById("modalExternalLabel");
  const serviceVideoPreview = document.querySelector("[data-preview-video]");

  const CREATIVES = {
    "ugc-hook-reel": {
      category: "VIDEO AD · 9:16 UGC EDIT",
      title: "UGC Retention Edit",
      desc: "Transformed a flat, single-shot talking-head UGC clip filled with pauses and dead air into an engaging performance ad. Engineered a scroll-stopping hook in the first 2 seconds, tightened the pacing with rhythmic cuts and visual dynamics, and structured the edit to maximize watch time and drive sales.",
      vimeoId: "1245006658",
      vimeoPoster: "assets/video-thumb-1.jpg",
      vimeoTitle: "Video Ad 1",
      specs: [
        { label: "Raw Input", value: "Single-Shot UGC" },
        { label: "Hook Window", value: "First 2 Seconds" },
        { label: "Format", value: "9:16 Vertical" },
        { label: "Goal", value: "Watch Time & Sales" }
      ]
    },
    "product-demo-cut": {
      category: "VIDEO AD · 9:16 FOUNDER PROMO",
      title: "Founder Promo Edit",
      desc: "Turned a slow, unedited founder talking-head video full of pauses and dead air into a fast-paced, informative promotional reel. Stripped out every pause to tighten delivery speed, then layered motion graphics, visual effects, punchy sound effects, and background music to hold attention from start to finish.",
      vimeoId: "1253050839",
      vimeoPoster: "assets/video-thumb-2.jpg",
      vimeoTitle: "sv",
      specs: [
        { label: "Raw Input", value: "Slow Talking-Head" },
        { label: "Upgrades", value: "Motion, VFX & SFX" },
        { label: "Audio", value: "Music & Sound Design" },
        { label: "Format", value: "9:16 Vertical" }
      ]
    },
    "amazon-infographic": {
      category: "AMAZON MARKETPLACE · LISTING STACK",
      title: "VILA Flower Biscuit",
      desc: "Conversion-focused Amazon listing image stack for Synra's VILA Flower Biscuit (10 count), pairing tactile hands-on photography with scannable benefit icons (Botanical Blend, Breakable Biscuits, Individually Sealed) to boost mobile search CTR and conversion.",
      image: "assets/creative-amazon-vila.jpg",
      alt: "VILA Flower Biscuit Amazon infographic — Five-Plant Blend, One Floral Biscuit",
      containCream: true,
      externalUrl: "https://www.amazon.com/dp/B0GHZBXJ6P?th=1",
      externalLabel: "Visit Amazon Listing",
      specs: [
        { label: "Brand", value: "Synra (VILA)" },
        { label: "ASIN", value: "B0GHZBXJ6P" },
        { label: "Deliverables", value: "Listing Stack" },
        { label: "Channel", value: "Amazon US" }
      ]
    },
    "amazon-aplus": {
      category: "AMAZON MARKETPLACE · A+ CONTENT",
      title: "Topped Timothy Hay Bites",
      desc: "Scroll-stopping Amazon lifestyle infographic and A+ visual showcase highlighting treat variety for small pets with a bold headline hook, warm natural pet photography, and a crisp inset callout.",
      image: "assets/creative-amazon-hay-bites.jpg",
      alt: "Topped Timothy Hay Bites Amazon infographic — Same Old Treat Routine?",
      externalUrl: "https://www.amazon.com/dp/B0FJRNX5XF?th=1",
      externalLabel: "Visit Amazon Listing",
      specs: [
        { label: "Product", value: "Timothy Hay Bites" },
        { label: "ASIN", value: "B0FJRNX5XF" },
        { label: "Deliverables", value: "Infographics & A+" },
        { label: "Channel", value: "Amazon US" }
      ]
    },
    "revetix-super": {
      category: "STATIC AD · INSTAGRAM (4:5)",
      title: "Revetix — SUPER™",
      desc: "Created ~80 static ad creatives for Revetix's flagship longevity supplement SUPER™, pairing verified social-proof callouts, clinical ingredient messaging, and studio amber-glass product photography built to convert on Instagram.",
      image: "assets/creative-revetix-super.jpg",
      alt: "Revetix SUPER Longevity Capsules Instagram static ad",
      isPortrait: true,
      externalUrl: "https://www.instagram.com/superevetix/",
      externalLabel: "Visit Instagram Page",
      specs: [
        { label: "Brand", value: "Revetix" },
        { label: "Product", value: "SUPER™ Capsules" },
        { label: "Volume", value: "~80 Static Ads" },
        { label: "Channel", value: "Instagram (4:5)" }
      ]
    },
    "matcha-redesign": {
      category: "META STATIC AD · REDESIGN (4:5)",
      title: "Matcha, Made Simple",
      desc: "Spotted a low-impression beverage ad in the Meta Ads Library and rebuilt it from the ground up into a clean, conversion-ready static ad combining tactile pour motion, serene editorial typography, and a focused three-word ritual hook ('Whisk. Pour. Sip.').",
      image: "assets/creative-matcha-redesign.jpg",
      alt: "Matcha, Made Simple Meta static ad redesign",
      isPortrait: true,
      specs: [
        { label: "Type", value: "Ad Library Redesign" },
        { label: "Format", value: "4:5 Static Ad" },
        { label: "Channel", value: "Meta Feed" },
        { label: "Goal", value: "Stop Scroll & Convert" }
      ]
    },
    "service-static-holiday": {
      category: "01 / STATIC AD DESIGN",
      title: "Holiday Jewelry Static Ad",
      desc: "Gift-focused seasonal static ad engineered to stop thumbs on Meta and Instagram feeds. Combines an emotional gifting headline, high-contrast 20% off scalloped badge, macro gold filigree product focus, and a crisp bottom CTA pill built to drive clicks and seasonal sales.",
      image: "assets/service-static-ad.jpg",
      alt: "A Holiday Gift Mom Will Truly Love To Wear — 20% Off gold ring static ad design",
      specs: [
        { label: "Format", value: "1:1 Static Ad" },
        { label: "Angle", value: "Holiday Gifting" },
        { label: "Channels", value: "Meta & Instagram" },
        { label: "Goal", value: "Click-Through & Sales" }
      ]
    },
    "service-amazon-feature": {
      category: "AMAZON LISTING · 01 / FEATURE PHOTO",
      title: "Feature Photo Infographic",
      desc: "High-impact Amazon feature visual spotlighting key product benefits around a hero bottle render with crisp icon callouts for instant mobile comprehension.",
      image: "assets/service-amazon-feature.jpg",
      alt: "Grow a Thriving Aquarium feature photo infographic",
      specs: [
        { label: "Slide Role", value: "Feature Highlights" },
        { label: "Format", value: "1:1 Amazon Gallery" },
        { label: "Channel", value: "Amazon Marketplace" },
        { label: "Goal", value: "Fast Benefit Clarity" }
      ]
    },
    "service-amazon-painpoint": {
      category: "AMAZON LISTING · 02 / PAIN POINT PHOTO",
      title: "Pain Point Photo",
      desc: "Problem-agitation listing slide addressing struggling rooted plants with a bold top hook banner and a clear cutaway inset demonstrating root-zone delivery.",
      image: "assets/service-amazon-painpoint.jpg",
      alt: "Rooted Plants Struggling pain point infographic",
      specs: [
        { label: "Slide Role", value: "Pain Point & Proof" },
        { label: "Format", value: "1:1 Amazon Gallery" },
        { label: "Channel", value: "Amazon Marketplace" },
        { label: "Goal", value: "Build Buyer Urgency" }
      ]
    },
    "service-amazon-value": {
      category: "AMAZON LISTING · 03 / CONVEY VALUE PHOTO",
      title: "Convey Value Photo",
      desc: "Multi-use value visual showing shoppers that a single bottle feeds four distinct rooted aquarium plant species, increasing perceived value and reducing hesitation.",
      image: "assets/service-amazon-value.jpg",
      alt: "One Fertilizer Multiple Rooted Plants convey value infographic",
      specs: [
        { label: "Slide Role", value: "Convey Value & Versatility" },
        { label: "Format", value: "1:1 Amazon Gallery" },
        { label: "Channel", value: "Amazon Marketplace" },
        { label: "Goal", value: "Lift Conversion Rate" }
      ]
    }
  };

  // Sticky header border on scroll
  const syncHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  // Hero stat cards counting & sequential platform reveal
  const statsGrid = document.getElementById("statsGrid");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const animateCount = (el) => {
    const target = Number(el.dataset.countTo || 0);
    const suffix = el.dataset.countSuffix || "";
    const duration = Number(el.dataset.countDuration || 1200);
    const startTime = performance.now();

    el.textContent = `0${suffix}`;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Smooth ease-out quartic curve
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(target * eased);
      el.textContent = `${current}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    };

    requestAnimationFrame(tick);
  };

  const animatePlatforms = (container) => {
    const parts = Array.from(container.querySelectorAll(".platform-token, .platform-sep"));
    container.classList.add("is-animating");

    // Trigger sequential count-in rhythm: Meta (120ms), dot (360ms), TikTok (460ms), dot (720ms), Amazon (820ms)
    const delays = [120, 360, 460, 720, 820];
    parts.forEach((part, idx) => {
      setTimeout(() => {
        part.classList.add("is-revealed");
      }, delays[idx] ?? idx * 200);
    });
  };

  if (statsGrid && !prefersReducedMotion) {
    let hasAnimatedStats = false;
    const triggerStats = () => {
      if (hasAnimatedStats) return;
      hasAnimatedStats = true;

      statsGrid.querySelectorAll("[data-count-to]").forEach(animateCount);
      statsGrid.querySelectorAll("[data-platform-sequence]").forEach(animatePlatforms);
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            triggerStats();
            observer.disconnect();
          }
        },
        { threshold: 0.25 }
      );
      observer.observe(statsGrid);
    } else {
      triggerStats();
    }
  }

  // Mobile nav toggle
  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  // Subtle slide-up reveal across sections on scroll
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revealGroups = [
      document.querySelectorAll(".hero-kicker, .hero-title, .hero-subtitle, .hero-actions"),
      document.querySelectorAll("#statsGrid .stat-card"),
      document.querySelectorAll("#work .section-kicker, #work .section-title, #work .filter-bar"),
      document.querySelectorAll("#work .creative-card"),
      document.querySelectorAll("#services .section-kicker, #services .section-title"),
      document.querySelectorAll("#services .service-card"),
      document.querySelectorAll("#process .section-kicker, #process .section-title"),
      document.querySelectorAll("#process .process-card"),
      document.querySelectorAll("#stack .section-kicker, #stack .section-title"),
      document.querySelectorAll("#stack .stack-panel"),
      document.querySelectorAll("#testimonials .section-kicker, #testimonials .section-title"),
      document.querySelectorAll("#testimonials .testimonials-marquee"),
      document.querySelectorAll("#contact .contact-info, #contact .contact-form-card"),
      document.querySelectorAll(".site-footer .footer-inner")
    ];

    const revealElement = (el) => {
      if (!el.classList.contains("reveal-pending")) return;
      el.classList.add("reveal-active");
      el.classList.remove("reveal-pending");

      const delayMs = parseInt(el.style.getPropertyValue("--reveal-delay") || "0", 10);
      setTimeout(() => {
        el.classList.remove("reveal-active");
        el.style.removeProperty("--reveal-delay");
      }, 560 + delayMs);
    };

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    revealGroups.forEach((group) => {
      Array.from(group).forEach((el, idx) => {
        const rect = el.getBoundingClientRect();
        // If already scrolled past (e.g., anchor link load), leave immediately visible
        if (rect.bottom < 0) return;

        const delay = Math.min(idx * 55, 220);
        el.style.setProperty("--reveal-delay", `${delay}ms`);
        el.classList.add("reveal-pending");

        if (rect.top < window.innerHeight * 0.92) {
          // Above the fold on initial load: trigger gentle entrance on next frame
          requestAnimationFrame(() => {
            requestAnimationFrame(() => revealElement(el));
          });
        } else {
          revealObserver.observe(el);
        }
      });
    });
  }

  // Portfolio category filter
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";

      filterButtons.forEach((item) => {
        const isCurrent = item === btn;
        item.classList.toggle("is-active", isCurrent);
        item.setAttribute("aria-selected", String(isCurrent));
      });

      creativeCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
        if (match && card.classList.contains("reveal-pending")) {
          card.classList.remove("reveal-pending");
          card.style.removeProperty("--reveal-delay");
        }
      });
    });
  });

  let activeVimeoPlayer = null;

  const PLAY_ICON_SVG = `<svg width="13" height="15" viewBox="0 0 14 16" fill="none"><path d="M2 1.8L12.6 8L2 14.2V1.8Z" fill="currentColor" /></svg>`;
  const PAUSE_ICON_SVG = `<svg width="13" height="15" viewBox="0 0 14 16" fill="none"><rect x="2.5" y="2" width="3.2" height="12" rx="1" fill="currentColor" /><rect x="8.3" y="2" width="3.2" height="12" rx="1" fill="currentColor" /></svg>`;
  const SOUND_ON_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`;
  const SOUND_OFF_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>`;

  const mountCleanVimeo = (item) => {
    const cleanUrl = `https://player.vimeo.com/video/${item.vimeoId}?controls=0&autoplay=1&title=0&byline=0&portrait=0&badge=0&vimeo_logo=0&autopause=0&loop=1&playsinline=1&dnt=1&app_id=58479`;
    modalPreview.classList.remove("modal-preview-cream", "modal-preview-portrait");
    modalPreview.classList.add("modal-preview-vertical");
    modalPreview.innerHTML = `
      <div class="modal-vimeo-stage" id="modalVimeoStage">
        <img class="modal-video-poster" id="modalVideoPoster" src="${item.vimeoPoster}" alt="${item.title}" />
        <button type="button" class="modal-video-overlay is-paused" id="modalVideoToggle" aria-label="Play video">
          <span class="subtle-play-btn" id="modalPlayIcon" aria-hidden="true">${PLAY_ICON_SVG}</span>
        </button>
        <button type="button" class="modal-mute-btn" id="modalMuteToggle" aria-label="Toggle sound" hidden>${SOUND_ON_SVG}</button>
      </div>`;

    const stage = document.getElementById("modalVimeoStage");
    const poster = document.getElementById("modalVideoPoster");
    const toggleBtn = document.getElementById("modalVideoToggle");
    const playIcon = document.getElementById("modalPlayIcon");
    const muteBtn = document.getElementById("modalMuteToggle");

    let player = null;
    let isMounted = false;
    let isPlaying = false;
    let isMuted = false;

    const syncPlayUI = (playing) => {
      isPlaying = playing;
      if (toggleBtn) {
        toggleBtn.classList.toggle("is-paused", !playing);
        toggleBtn.setAttribute("aria-label", playing ? "Pause video" : "Play video");
      }
      if (playIcon) {
        playIcon.innerHTML = playing ? PAUSE_ICON_SVG : PLAY_ICON_SVG;
      }
      if (poster && playing) {
        poster.classList.add("is-hidden");
      }
      if (muteBtn && playing) {
        muteBtn.hidden = false;
      }
    };

    const syncMuteUI = (muted) => {
      isMuted = muted;
      if (muteBtn) {
        muteBtn.innerHTML = muted ? SOUND_OFF_SVG : SOUND_ON_SVG;
        muteBtn.setAttribute("aria-label", muted ? "Unmute video" : "Mute video");
      }
    };

    const mountIframeAndPlay = () => {
      if (isMounted || !stage) return;
      isMounted = true;

      const iframe = document.createElement("iframe");
      iframe.id = "modalVimeoFrame";
      iframe.src = cleanUrl;
      iframe.setAttribute("frameborder", "0");
      iframe.setAttribute("allow", "autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share");
      iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      iframe.title = item.vimeoTitle || item.title;
      stage.insertBefore(iframe, stage.firstChild);

      if (window.Vimeo && window.Vimeo.Player) {
        player = new window.Vimeo.Player(iframe);
        activeVimeoPlayer = player;
        player.on("play", () => syncPlayUI(true));
        player.on("pause", () => syncPlayUI(false));
        player.on("ended", () => syncPlayUI(false));
        player.play().catch(() => {
          player.setMuted(true).then(() => {
            syncMuteUI(true);
            return player.play();
          }).catch(() => {});
        });
      } else {
        syncPlayUI(true);
      }
    };

    if (toggleBtn) {
      toggleBtn.addEventListener("click", async () => {
        if (!isMounted) {
          mountIframeAndPlay();
          return;
        }
        if (!player) return;
        try {
          if (isPlaying) {
            await player.pause();
          } else {
            await player.setMuted(isMuted);
            await player.play();
          }
        } catch {
          try {
            await player.setMuted(true);
            syncMuteUI(true);
            await player.play();
          } catch {
            // ignore
          }
        }
      });
    }

    if (muteBtn) {
      muteBtn.addEventListener("click", async (ev) => {
        ev.stopPropagation();
        if (!player) return;
        try {
          const nextMuted = !isMuted;
          await player.setMuted(nextMuted);
          syncMuteUI(nextMuted);
        } catch {
          // ignore
        }
      });
    }
  };

  // Modal helpers
  const openModal = (id) => {
    const item = CREATIVES[id];
    if (!item || !modal) return;

    if (activeVimeoPlayer) {
      activeVimeoPlayer.destroy().catch(() => {});
      activeVimeoPlayer = null;
    }

    modalCategory.textContent = item.category;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.desc;

    modalSpecs.innerHTML = item.specs
      .map(
        (s) =>
          `<div class="modal-spec-box"><dt>${s.label}</dt><dd>${s.value}</dd></div>`
      )
      .join("");

    if (item.vimeoId) {
      mountCleanVimeo(item);
    } else if (item.image) {
      modalPreview.classList.remove("modal-preview-vertical");
      modalPreview.classList.toggle("modal-preview-cream", Boolean(item.containCream));
      modalPreview.classList.toggle("modal-preview-portrait", Boolean(item.isPortrait));
      modalPreview.innerHTML = `
        <div style="position:relative;width:100%;height:100%;">
          <img src="${item.image}" alt="${item.alt || item.title}" />
          ${
            item.overlay
              ? `<div class="ad-text-scrim"></div><div class="ad-overlay-copy"><span>30 Seconds</span><span>to Thicker Hair</span></div>`
              : ""
          }
        </div>`;
    } else if (item.beats) {
      modalPreview.classList.remove("modal-preview-cream", "modal-preview-portrait", "modal-preview-vertical");
      modalPreview.innerHTML = `
        <div class="storyboard-box">
          <span class="storyboard-pill">Creative Structure</span>
          <div class="storyboard-beats">
            ${item.beats
              .map(
                (b) =>
                  `<div class="storyboard-beat"><strong>${b.time}</strong><span>${b.text}</span></div>`
              )
              .join("")}
          </div>
        </div>`;
    }

    if (modalExternalLink && modalExternalLabel) {
      if (item.externalUrl) {
        modalExternalLink.href = item.externalUrl;
        modalExternalLabel.textContent = item.externalLabel || "Visit Live Listing";
        modalExternalLink.hidden = false;
        modalCta.classList.remove("btn-primary");
        modalCta.classList.add("btn-secondary");
      } else {
        modalExternalLink.hidden = true;
        modalExternalLink.removeAttribute("href");
        modalCta.classList.remove("btn-secondary");
        modalCta.classList.add("btn-primary");
      }
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    if (activeVimeoPlayer) {
      activeVimeoPlayer.destroy().catch(() => {});
      activeVimeoPlayer = null;
    }
    modal.hidden = true;
    modalPreview.innerHTML = "";
    document.body.style.overflow = "";
  };

  creativeCards.forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(card.dataset.id);
      }
    });
  });

  if (serviceVideoPreview) {
    serviceVideoPreview.addEventListener("click", () => openModal("ugc-hook-reel"));
    serviceVideoPreview.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal("ugc-hook-reel");
      }
    });
  }

  document.querySelectorAll("[data-amazon-preview], [data-service-preview]").forEach((tile) => {
    const id = tile.dataset.amazonPreview || tile.dataset.servicePreview;
    tile.addEventListener("click", () => openModal(id));
    tile.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(id);
      }
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalCta) modalCta.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Copy email button
  if (copyEmailBtn) {
    let resetTimer;
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email || TARGET_EMAIL;
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const tmp = document.createElement("textarea");
        tmp.value = email;
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }
      copyEmailBtn.textContent = "Email Copied";
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyEmailBtn.textContent = "Copy Email";
      }, 2200);
    });
  }

  // Contact form handler — 100% in-page AJAX delivery to errol.fuentes25@gmail.com (never opens visitor's email app)
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const brand = contactForm.brand.value.trim();
      const service = contactForm.service.value;

      if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.className = "form-status is-error";
        formStatus.textContent = "Please enter your name and a valid work email.";
        return;
      }

      const subject = `New Portfolio Inquiry: ${service} (${name})`;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }
      formStatus.className = "form-status";
      formStatus.textContent = "Sending your inquiry...";

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            subject,
            from_name: name,
            replyto: email,
            name,
            email,
            brand: brand || "Not provided",
            service,
            botcheck: ""
          })
        });

        const data = await response.json().catch(() => ({}));
        if (response.ok && data.success === true) {
          formStatus.className = "form-status is-success";
          formStatus.textContent = `Thanks, ${name}! Your inquiry for ${service} has been sent. Expect a reply within 24 hours.`;
          contactForm.reset();
        } else {
          throw new Error(data.message || `HTTP ${response.status}`);
        }
      } catch {
        formStatus.className = "form-status is-error";
        formStatus.textContent = "Something went wrong while sending. Please try again in a moment.";
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Inquiry";
        }
      }
    });
  }
})();
