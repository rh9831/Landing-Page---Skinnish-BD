(() => {
  "use strict";

  const PACKAGES = [
    {
      id: "serum",
      badge: "Be Bodywise Advanced hair Growth Serum",
      name: "Be Bodywise Advanced Hair Growth Serum",
      headline: "DHT ব্লক করে চুল পড়া থামান, চুল হোক আরও ঘন ও মজবুত।",
      subheadline: "চুলের গোড়া মজবুত করুন ভেতর থেকেই।",
      mediumCopy:
        "“First ever ২৩% হেয়ার গ্রোথ অ্যাক্টিভস সমৃদ্ধ সিরাম এবং সাথে আছে কোনো চিটচিটে ঝামেলা ছাড়াই ব্যবহারের স্মার্ট রোল-অন অ্যাপ্লিকেটর!”",
      ingredients: ["3% Rosemary", "3% Redensyl", "2% Anagain", "2% Aminexil"],
      benefits: [
        "DHT ব্লক করে",
        "স্ক্যাল্পের ভেতরে পুষ্টি জোগায়",
        "অতিরিক্ত চুল পড়া বন্ধ করে",
        "চুলের গোড়া মজবুত করে",
        "নতুন বেবি হেয়ার গজায়",
        "Sulphate & Paraben free"
      ],
      price: 1275,
      regularPrice: 2090,
      discountBadge: "39% Special Discount",
      freeDelivery: false,
      isCombo: false
    },
    {
      id: "spray",
      badge: "Bare Anatomy Rosemary & Rice Water Hair Spray",
      name: "Bare Anatomy Rosemary & Rice Water Hair Growth Spray",
      headline: "চুল পড়া বন্ধ করে, চুলের ঘনত্ব বাড়ায়।",
      subheadline:
        "স্ক্যাল্পে রক্ত সঞ্চালন বাড়ান, সারাদিন চুলকে সুরক্ষা ও পুষ্টি দিন স্ক্যাল্প কে করে তুলুন হেলদি।",
      mediumCopy: "",
      ingredients: ["Rosemary Extract", "Rice Water"],
      benefits: [
        "স্ক্যাল্পে রক্ত সঞ্চালন বাড়ায় ও স্ক্যাল্প সুস্থ রাখে",
        "চুল পড়া বন্ধ করে",
        "চুলের ঘনত্ব ও ভলিউম বাড়ায়",
        "চুল ভেঙে যাওয়া (Breakage) কমায়",
        "ফ্রিজিনেস দূর করে উজ্জ্বলতা বাড়ায়",
        "Sulphate & Paraben free"
      ],
      price: 1350,
      regularPrice: 2210,
      discountBadge: "39% Special Discount",
      freeDelivery: false,
      isCombo: false
    },
    {
      id: "combo",
      badge: "Hair Bliss Combo",
      name: "Hair Bliss Combo (1 Hair Serum + 1 Hair Spray)",
      headline:
        "মাত্র ৩ মাসের হেয়ার কেয়ার রুটিন-আয়নায় তাকিয়ে নিজেই দেখবেন দৃশ্যমান পরিবর্তন।",
      subheadline: "প্রকৃতির পুষ্টি আর ক্লিনিক্যাল পাওয়ার এখন একসাথে।",
      mediumCopy: "",
      ingredients: [],
      benefits: [],
      price: 2400,
      regularPrice: 4300,
      discountBadge: "39% Discounted Products + 225tk Combo Offer + Free Delivery",
      freeDelivery: true,
      isCombo: true
    }
  ];

  const POLICIES = {
    terms: {
      title: "Terms & Conditions",
      html: "<p>Skinnish BD-তে প্রদত্ত সকল প্রোডাক্ট শতভাগ অরিজিনাল। অর্ডার কনফার্ম করার পর আমাদের প্রতিনিধি ফোনে ডেলিভারি নিশ্চিত করবেন। ডেলিভারির সময় প্রোডাক্ট যাচাই করে পেমেন্ট করার অনুরোধ রইল।</p>"
    },
    privacy: {
      title: "Privacy Policy",
      html: "<p>আপনার নাম, মোবাইল নম্বর এবং ডেলিভারি ঠিকানা শুধুমাত্র আপনার অর্ডার প্রসেস ও ডেলিভারি নিশ্চিত করার জন্য ব্যবহৃত হয়। আমরা কোনো তৃতীয় পক্ষের সাথে আপনার ব্যক্তিগত তথ্য শেয়ার করি না।</p>"
    },
    refund: {
      title: "Return & Refund Policy",
      html: "<p>ডেলিভারিম্যানের সামনে প্রোডাক্ট চেক করে কোনো ধরনের ত্রুটি বা ড্যামেজ পেলে সাথে সাথেই রিটার্ন করতে পারবেন। সিল খোলা বা ব্যবহৃত প্রোডাক্টের ক্ষেত্রে রিটার্ন প্রযোজ্য নয়। অর্ডার করার পর কাস্টমার পার্সেল রিসিভ না করলে বা অযথা রিটার্ন করলে ডেলিভারি চার্জ কাস্টমারকে বহন করতে হবে। যেকোনো সহায়তায় কল করুন: <strong>01581937336</strong>।</p>"
    }
  };

  let activeSlide = 0;
  let selectedPkgId = "combo";
  let quantity = 1;

  // Hero 7s auto-advance + border progress state
  const HERO_DURATION = 7000;
  let heroElapsed = 0;
  let heroLastTick = null;
  let heroPaused = false;

  // 1. Hero 3D Carousel & Live Synced Details
  function renderHeroDetails(index) {
    const pkg = PACKAGES[index];
    document.getElementById("hero-badge").textContent = pkg.badge;
    document.getElementById("hero-headline").textContent = pkg.headline;
    document.getElementById("hero-subheadline").textContent = pkg.subheadline;

    const mediumCopy = document.getElementById("hero-medium-copy");
    if (pkg.mediumCopy) {
      mediumCopy.textContent = pkg.mediumCopy;
      mediumCopy.hidden = false;
    } else {
      mediumCopy.hidden = true;
    }

    const ingredientsWrap = document.getElementById("hero-ingredients");
    ingredientsWrap.innerHTML = "";
    if (pkg.ingredients.length > 0) {
      ingredientsWrap.hidden = false;
      pkg.ingredients.forEach((item) => {
        const span = document.createElement("span");
        span.className = "ingredient-pill";
        span.textContent = item;
        ingredientsWrap.appendChild(span);
      });
    } else {
      ingredientsWrap.hidden = true;
    }

    const benefitsWrap = document.getElementById("hero-benefits");
    benefitsWrap.innerHTML = "";
    if (pkg.benefits.length > 0) {
      benefitsWrap.hidden = false;
      pkg.benefits.forEach((b) => {
        const li = document.createElement("li");
        li.className = "benefit-item";
        li.innerHTML = `<span class="check-dot" aria-hidden="true">✓</span><span></span>`;
        li.querySelector("span:last-child").textContent = b;
        benefitsWrap.appendChild(li);
      });
    } else {
      benefitsWrap.hidden = true;
    }

    document.getElementById("hero-discount-badge").textContent = pkg.discountBadge;
    document.getElementById("hero-price").textContent = `৳${pkg.price.toLocaleString("en-US")}`;
    document.getElementById("hero-regular-price").textContent = `৳${pkg.regularPrice.toLocaleString("en-US")}`;
  }

  function updateActiveCardBorderProgress(progress) {
    document.querySelectorAll(".carousel-card").forEach((card) => {
      const rect = card.querySelector(".card-progress-rect");
      if (!rect) return;
      if (card.classList.contains("is-active")) {
        rect.style.strokeDashoffset = String(100 * (1 - progress));
      } else {
        rect.style.strokeDashoffset = "100";
      }
    });
  }

  function setHeroSlide(index, syncOrder = false) {
    const total = PACKAGES.length;
    activeSlide = ((index % total) + total) % total;
    const prevIdx = (activeSlide - 1 + total) % total;
    const nextIdx = (activeSlide + 1) % total;

    document.querySelectorAll(".carousel-card").forEach((card) => {
      const i = Number(card.dataset.index);
      card.classList.remove("is-active", "is-prev", "is-next");
      if (i === activeSlide) card.classList.add("is-active");
      else if (i === prevIdx) card.classList.add("is-prev");
      else if (i === nextIdx) card.classList.add("is-next");
    });

    document.querySelectorAll("#hero-dots .dot").forEach((dot) => {
      dot.classList.toggle("is-active", Number(dot.dataset.index) === activeSlide);
    });

    heroElapsed = 0;
    updateActiveCardBorderProgress(0);
    renderHeroDetails(activeSlide);

    if (syncOrder) {
      selectPackage(PACKAGES[activeSlide].id);
    }
  }

  function startHeroTimerLoop() {
    function tick(now) {
      if (heroLastTick === null) heroLastTick = now;
      const dt = now - heroLastTick;
      heroLastTick = now;

      if (!heroPaused) {
        heroElapsed += dt;
        if (heroElapsed >= HERO_DURATION) {
          setHeroSlide(activeSlide + 1, false);
        } else {
          updateActiveCardBorderProgress(heroElapsed / HERO_DURATION);
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function initHeroCarousel() {
    const stage = document.getElementById("hero-carousel");

    document.querySelectorAll(".carousel-card").forEach((card) => {
      card.addEventListener("click", () => {
        setHeroSlide(Number(card.dataset.index), true);
      });
    });

    document.querySelectorAll("#hero-dots .dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        setHeroSlide(Number(dot.dataset.index), true);
      });
    });

    stage?.addEventListener("mouseenter", () => { heroPaused = true; });
    stage?.addEventListener("mouseleave", () => { heroPaused = false; });
    stage?.addEventListener("touchstart", () => { heroPaused = true; }, { passive: true });
    stage?.addEventListener("touchend", () => { heroPaused = false; }, { passive: true });

    document.getElementById("hero-order-btn")?.addEventListener("click", () => {
      selectPackage(PACKAGES[activeSlide].id);
      document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
    });

    setHeroSlide(0, false);
    startHeroTimerLoop();
  }

  // Helper: Expanding Pill Pagination + 5s Auto-Advance for Horizontal Carousels
  function setupAutoCarousel({ track, paginationEl, totalItems, shouldPauseFn }) {
    let activeIdx = 0;
    let isInteracting = false;
    let scrollRaf = null;

    // Build exact 1 dot per item
    const dotsFragment = document.createDocumentFragment();
    for (let i = 0; i < totalItems; i++) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `pill-dot${i === 0 ? " is-active" : ""}`;
      dot.setAttribute("aria-label", `স্লাইড ${i + 1}`);
      dot.addEventListener("click", () => {
        scrollToItem(i);
      });
      dotsFragment.appendChild(dot);
    }
    paginationEl.appendChild(dotsFragment);

    const dots = Array.from(paginationEl.querySelectorAll(".pill-dot"));

    function setActiveDot(idx) {
      activeIdx = idx;
      dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
    }

    function scrollToItem(idx) {
      const targetCard = track.children[idx];
      if (!targetCard) return;
      track.scrollTo({
        left: targetCard.offsetLeft - track.offsetLeft,
        behavior: "smooth"
      });
      setActiveDot(idx);
    }

    track.addEventListener("scroll", () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = null;
        const cards = Array.from(track.children);
        if (!cards.length) return;
        const step = (cards[1]?.offsetLeft - cards[0].offsetLeft) || cards[0].offsetWidth;
        const idx = Math.min(totalItems - 1, Math.max(0, Math.round(track.scrollLeft / step)));
        setActiveDot(idx);
      });
    }, { passive: true });

    track.addEventListener("mouseenter", () => { isInteracting = true; });
    track.addEventListener("mouseleave", () => { isInteracting = false; });
    track.addEventListener("touchstart", () => { isInteracting = true; }, { passive: true });
    track.addEventListener("touchend", () => { isInteracting = false; }, { passive: true });

    setInterval(() => {
      if (isInteracting || (shouldPauseFn && shouldPauseFn())) return;
      const next = (activeIdx + 1) % totalItems;
      scrollToItem(next);
    }, 5000);
  }

  // 2. Video Carousel (Thumbnails, NO autoplay, preload="none", Expanding Pill Dots, 5s auto-advance)
  function initVideoCarousel() {
    const track = document.getElementById("video-carousel-track");
    const paginationEl = document.getElementById("video-pagination");
    if (!track || !paginationEl) return;

    const totalVideos = 20;
    let isAnyVideoPlaying = false;
    const fragment = document.createDocumentFragment();

    for (let i = 1; i <= totalVideos; i++) {
      const card = document.createElement("div");
      card.className = "video-card";

      const frame = document.createElement("div");
      frame.className = "video-frame";

      const thumb = document.createElement("img");
      thumb.src = `assets/Thumbnail/${i}.webp`;
      thumb.alt = `Skinnish BD Video Review ${i}`;
      thumb.className = "video-thumb-img";
      thumb.loading = "lazy";
      thumb.decoding = "async";

      const overlay = document.createElement("button");
      overlay.type = "button";
      overlay.className = "video-poster-overlay";
      overlay.setAttribute("aria-label", `ভিডিও রিভিউ ${i} প্লে করুন`);
      overlay.innerHTML = `
        <span class="play-circle" aria-hidden="true">&#9654;</span>
        <span class="video-label">Review #${i} • Click to Play</span>
      `;

      overlay.addEventListener("click", () => {
        track.querySelectorAll("video").forEach((v) => {
          if (!v.paused) v.pause();
        });

        const video = document.createElement("video");
        video.src = `assets/videos/${i}.mp4`;
        video.poster = thumb.src;
        video.controls = true;
        video.preload = "none";
        video.playsInline = true;

        video.addEventListener("play", () => { isAnyVideoPlaying = true; });
        video.addEventListener("pause", () => {
          isAnyVideoPlaying = Array.from(track.querySelectorAll("video")).some((v) => !v.paused);
        });
        video.addEventListener("ended", () => {
          isAnyVideoPlaying = Array.from(track.querySelectorAll("video")).some((v) => !v.paused);
        });

        frame.innerHTML = "";
        frame.appendChild(video);
        video.play().catch(() => {});
      });

      frame.appendChild(thumb);
      frame.appendChild(overlay);
      card.appendChild(frame);
      fragment.appendChild(card);
    }

    track.appendChild(fragment);

    setupAutoCarousel({
      track,
      paginationEl,
      totalItems: totalVideos,
      shouldPauseFn: () => isAnyVideoPlaying
    });
  }

  // 3. Customer Review Post Carousel (Full image without crop, No Lightbox, Expanding Pill Dots, 5s auto-advance)
  function initPostCarousel() {
    const track = document.getElementById("post-carousel-track");
    const paginationEl = document.getElementById("post-pagination");
    if (!track || !paginationEl) return;

    const totalPosts = 24;
    const fragment = document.createDocumentFragment();

    for (let i = 1; i <= totalPosts; i++) {
      const card = document.createElement("div");
      card.className = "review-post-card";

      const img = document.createElement("img");
      img.src = `assets/reviews/${i}.webp`;
      img.alt = `Skinnish BD Customer Review ${i}`;
      img.loading = "lazy";
      img.decoding = "async";
      img.width = 280;
      img.height = 280;

      card.appendChild(img);
      fragment.appendChild(card);
    }

    track.appendChild(fragment);

    setupAutoCarousel({
      track,
      paginationEl,
      totalItems: totalPosts
    });
  }

  // 4. Order Form & Cart Sync
  function getSelectedPkg() {
    return PACKAGES.find((p) => p.id === selectedPkgId) || PACKAGES[2];
  }

  function updateOrderSummary() {
    const pkg = getSelectedPkg();
    const zone = document.getElementById("delivery-zone")?.value || "dhaka";
    const subtotal = pkg.price * quantity;
    const isFreeDelivery = pkg.freeDelivery || quantity >= 2;
    const deliveryCharge = isFreeDelivery ? 0 : zone === "dhaka" ? 80 : 120;
    const total = subtotal + deliveryCharge;

    document.getElementById("qty-value").textContent = String(quantity);
    document.getElementById("header-cart-count").textContent = String(quantity);
    document.getElementById("summary-pkg-name").textContent = pkg.name;
    document.getElementById("summary-qty").textContent = String(quantity);
    document.getElementById("summary-subtotal").textContent = `৳${subtotal.toLocaleString("en-US")}`;

    const savingsRow = document.getElementById("summary-savings-row");
    if (pkg.isCombo) {
      savingsRow.hidden = false;
      document.getElementById("summary-savings").textContent = `-৳${(225 * quantity).toLocaleString("en-US")}`;
    } else {
      savingsRow.hidden = true;
    }

    const delEl = document.getElementById("summary-delivery");
    if (isFreeDelivery) {
      delEl.textContent = "ফ্রি (৳0)";
      delEl.className = "free-text";
    } else {
      delEl.textContent = `৳${deliveryCharge}`;
      delEl.className = "";
    }

    document.getElementById("summary-total").textContent = `৳${total.toLocaleString("en-US")}`;
  }

  function selectPackage(pkgId) {
    selectedPkgId = pkgId;
    document.querySelectorAll(".package-card").forEach((card) => {
      const isMatch = card.dataset.pkg === pkgId;
      card.classList.toggle("is-selected", isMatch);
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = isMatch;
    });
    updateOrderSummary();
  }

  function initOrderForm() {
    document.querySelectorAll(".package-card").forEach((card) => {
      card.addEventListener("click", () => {
        selectPackage(card.dataset.pkg);
      });
    });

    document.getElementById("qty-minus")?.addEventListener("click", () => {
      if (quantity > 1) {
        quantity -= 1;
        updateOrderSummary();
      }
    });

    document.getElementById("qty-plus")?.addEventListener("click", () => {
      if (quantity < 10) {
        quantity += 1;
        updateOrderSummary();
      }
    });

    document.getElementById("delivery-zone")?.addEventListener("change", updateOrderSummary);

    const form = document.getElementById("order-form");
    const errEl = document.getElementById("form-error-msg");

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("customer-name").value.trim();
      const phone = document.getElementById("customer-phone").value.trim();
      const address = document.getElementById("customer-address").value.trim();

      if (!name || !phone || !address) {
        errEl.textContent = "অনুগ্রহ করে আপনার নাম, মোবাইল নম্বর এবং সম্পূর্ণ ঠিকানা লিখুন।";
        errEl.hidden = false;
        return;
      }

      if (!/^01[3-9]\d{8}$/.test(phone.replace(/[\s-]/g, ""))) {
        errEl.textContent = "অনুগ্রহ করে সঠিক ১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর লিখুন (যেমন: 01581937336)।";
        errEl.hidden = false;
        return;
      }

      errEl.hidden = true;
      const pkg = getSelectedPkg();
      const totalText = document.getElementById("summary-total").textContent;
      const orderId = `SK-${Math.floor(100000 + Math.random() * 900000)}`;

      document.getElementById("confirm-modal-msg").innerHTML =
        `অর্ডার আইডি: <strong>${orderId}</strong><br>` +
        `প্যাকেজ: <strong>${pkg.name}</strong> (${quantity}টি)<br>` +
        `মোট পেমেন্ট (COD): <strong>${totalText}</strong><br><br>` +
        `আমাদের প্রতিনিধি শীঘ্রই <strong>${phone}</strong> নম্বরে কল করে ডেলিভারি নিশ্চিত করবেন।`;

      openModal("confirm-modal");
      form.reset();
      quantity = 1;
      selectPackage("combo");
    });

    updateOrderSummary();
  }

  // 5. FAQ Accordion (Closed by Default)
  function initFaq() {
    document.querySelectorAll(".faq-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const answer = item.querySelector(".faq-answer");
        const isOpen = btn.getAttribute("aria-expanded") === "true";

        btn.setAttribute("aria-expanded", String(!isOpen));
        item.classList.toggle("is-open", !isOpen);
        answer.hidden = isOpen;
      });
    });
  }

  // 6. Modals (Search, Cart, Policy, Confirmation)
  function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.hidden = false;
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.hidden = true;
  }

  function renderSearchResults(query = "") {
    const wrap = document.getElementById("search-results");
    if (!wrap) return;
    const q = query.trim().toLowerCase();
    const matches = PACKAGES.filter(
      (p) => p.name.toLowerCase().includes(q) || p.headline.toLowerCase().includes(q)
    );

    wrap.innerHTML = "";
    if (matches.length === 0) {
      wrap.innerHTML = `<p style="margin:0;color:var(--text-muted)">কোনো প্রোডাক্ট পাওয়া যায়নি।</p>`;
      return;
    }

    matches.forEach((p, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-result-item";
      btn.innerHTML = `<span><strong>${p.name}</strong></span><span style="color:var(--accent);font-weight:800">৳${p.price.toLocaleString("en-US")}</span>`;
      btn.addEventListener("click", () => {
        const slideIndex = PACKAGES.findIndex((item) => item.id === p.id);
        setHeroSlide(slideIndex >= 0 ? slideIndex : idx, true);
        closeModal("search-modal");
        document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
      });
      wrap.appendChild(btn);
    });
  }

  function renderCartModal() {
    const body = document.getElementById("cart-body");
    if (!body) return;
    const pkg = getSelectedPkg();
    const subtotal = pkg.price * quantity;
    body.innerHTML = `
      <div class="neu-inset" style="padding:14px;margin-bottom:14px">
        <div style="display:flex;justify-content:space-between;gap:10px;align-items:center">
          <div>
            <strong>${pkg.name}</strong>
            <div style="font-size:0.86rem;color:var(--text-muted)">পরিমাণ: ${quantity}টি • ৳${pkg.price.toLocaleString("en-US")} প্রতিটি</div>
          </div>
          <strong style="color:var(--accent);font-size:1.1rem">৳${subtotal.toLocaleString("en-US")}</strong>
        </div>
      </div>
    `;
  }

  function initModals() {
    document.getElementById("open-search-btn")?.addEventListener("click", () => {
      renderSearchResults("");
      openModal("search-modal");
      document.getElementById("search-input")?.focus();
    });

    document.getElementById("search-input")?.addEventListener("input", (e) => {
      renderSearchResults(e.target.value);
    });

    document.getElementById("open-cart-btn")?.addEventListener("click", () => {
      renderCartModal();
      openModal("cart-modal");
    });

    document.getElementById("cart-checkout-btn")?.addEventListener("click", () => {
      closeModal("cart-modal");
      document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
    });

    document.querySelectorAll("[data-policy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = POLICIES[btn.dataset.policy];
        if (!p) return;
        document.getElementById("policy-modal-title").textContent = p.title;
        document.getElementById("policy-modal-body").innerHTML = p.html;
        openModal("policy-modal");
      });
    });

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });

    document.querySelectorAll(".modal-overlay").forEach((overlay) => {
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) overlay.hidden = true;
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeroCarousel();
    initVideoCarousel();
    initPostCarousel();
    initOrderForm();
    initFaq();
    initModals();
  });
})();
