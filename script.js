/* =========================================================
   Skrip Interaktif - Pesan Terakhir untuk Windy
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initSplashMusic();
  initFloatingPetals();
  initQuotesPage();
  initGalleryLightbox();
  initVideoPlayers();
});

/**
 * Efek hati lembut mengambang di latar belakang
 */
function initFloatingPetals() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const container = document.createElement("div");
  container.className = "floating-petals";
  container.setAttribute("aria-hidden", "true");

  const symbols = ["♥", "♡", "✿"];
  const count = 12;

  for (let i = 0; i < count; i += 1) {
    const el = document.createElement("span");
    el.className = "petal";
    el.textContent = symbols[i % symbols.length];
    el.style.left = `${(i * 8.3 + (i % 3) * 2) % 96}%`;
    el.style.fontSize = `${0.85 + (i % 4) * 0.25}rem`;
    el.style.animationDuration = `${12 + (i % 5) * 3}s`;
    el.style.animationDelay = `${-(i * 1.9)}s`;
    container.appendChild(el);
  }

  document.body.prepend(container);
}

/**
 * Mengatur kartu pesan, tombol indikator angka, dan navigasi keyboard di halaman2.html
 */
function initQuotesPage() {
  const quoteSlides = document.querySelectorAll(".quote-slide");
  const quoteCounterEl = document.getElementById("quote-counter");
  const quoteBoxEl = document.getElementById("quote-box");
  const quoteDotsEl = document.getElementById("quote-dots");
  const prevBtn = document.getElementById("prev-quote");
  const nextBtn = document.getElementById("next-quote");

  if (!quoteSlides.length || !prevBtn || !nextBtn) return;

  let currentIndex = 0;
  const dotButtons = [];

  if (quoteDotsEl) {
    quoteSlides.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "quote-dot";
      dot.textContent = String(index + 1);
      dot.setAttribute("aria-label", `Buka pesan nomor ${index + 1}`);
      dot.addEventListener("click", () => {
        if (index !== currentIndex) {
          currentIndex = index;
          renderQuote(true);
        }
      });
      quoteDotsEl.appendChild(dot);
      dotButtons.push(dot);
    });
  }

  function renderQuote(animate = false) {
    const updateContent = () => {
      quoteSlides.forEach((slide, index) => {
        slide.hidden = index !== currentIndex;
      });
      dotButtons.forEach((dot, index) => {
        dot.classList.toggle("is-active", index === currentIndex);
        dot.setAttribute("aria-current", index === currentIndex ? "true" : "false");
      });
      if (quoteCounterEl) {
        quoteCounterEl.textContent = `Pesan ${currentIndex + 1} dari ${quoteSlides.length}`;
      }
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex === quoteSlides.length - 1;
    };

    if (!animate || !quoteBoxEl) {
      updateContent();
      return;
    }

    quoteBoxEl.classList.add("is-changing");
    window.setTimeout(() => {
      updateContent();
      quoteBoxEl.classList.remove("is-changing");
    }, 180);
  }

  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex -= 1;
      renderQuote(true);
    }
  });

  nextBtn.addEventListener("click", () => {
    if (currentIndex < quoteSlides.length - 1) {
      currentIndex += 1;
      renderQuote(true);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" && currentIndex > 0) {
      currentIndex -= 1;
      renderQuote(true);
    } else if (event.key === "ArrowRight" && currentIndex < quoteSlides.length - 1) {
      currentIndex += 1;
      renderQuote(true);
    }
  });

  attachHorizontalSwipe(
    quoteBoxEl,
    () => {
      if (currentIndex < quoteSlides.length - 1) {
        currentIndex += 1;
        renderQuote(true);
      }
    },
    () => {
      if (currentIndex > 0) {
        currentIndex -= 1;
        renderQuote(true);
      }
    }
  );

  renderQuote(false);
}

/**
 * Mengatur filter kategori dan modal perbesaran foto (lightbox) dengan geser kiri/kanan di halaman3.html
 */
function initGalleryLightbox() {
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const mainGallery = document.getElementById("main-gallery");
  const favoriteSection = document.getElementById("favorite-section");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const closeBtn = document.getElementById("lightbox-close");
  const prevPhotoBtn = document.getElementById("lightbox-prev");
  const nextPhotoBtn = document.getElementById("lightbox-next");

  if (!galleryItems.length || !lightbox || !lightboxImg || !closeBtn) return;

  let activeIndex = 0;

  function getVisibleItems() {
    return galleryItems.filter((item) => !item.hidden && !item.closest("[hidden]"));
  }

  function showLightboxAt(index) {
    const visible = getVisibleItems();
    if (!visible.length) return;
    activeIndex = (index + visible.length) % visible.length;
    const item = visible[activeIndex];
    const img = item.querySelector("img");
    const captionEl = item.querySelector(".gallery-caption");
    if (!img) return;

    lightboxImg.src = img.getAttribute("src");
    lightboxImg.alt = img.getAttribute("alt") || "";
    lightboxCaption.textContent = captionEl ? captionEl.textContent.trim() : lightboxImg.alt;
    if (lightboxCounter) {
      lightboxCounter.textContent = `${activeIndex + 1} dari ${visible.length}`;
    }
  }

  function openLightboxForItem(item) {
    const visible = getVisibleItems();
    const index = visible.indexOf(item);
    if (index === -1) return;
    showLightboxAt(index);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.getAttribute("data-filter");
      filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));

      if (mainGallery) {
        mainGallery.hidden = category === "favorit";
      }
      if (favoriteSection) {
        favoriteSection.hidden = category !== "all" && category !== "favorit";
      }

      galleryItems.forEach((item) => {
        const itemCat = item.getAttribute("data-category");
        if (category === "all") {
          item.hidden = false;
        } else if (category === "favorit") {
          item.hidden = itemCat !== "favorit";
        } else {
          item.hidden = itemCat !== category;
        }
      });
    });
  });

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightboxForItem(item));
  });

  if (prevPhotoBtn) {
    prevPhotoBtn.addEventListener("click", () => showLightboxAt(activeIndex - 1));
  }
  if (nextPhotoBtn) {
    nextPhotoBtn.addEventListener("click", () => showLightboxAt(activeIndex + 1));
  }

  closeBtn.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") {
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      showLightboxAt(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      showLightboxAt(activeIndex + 1);
    }
  });

  attachHorizontalSwipe(
    lightbox,
    () => {
      if (lightbox.classList.contains("is-open")) showLightboxAt(activeIndex + 1);
    },
    () => {
      if (lightbox.classList.contains("is-open")) showLightboxAt(activeIndex - 1);
    }
  );
}

/**
 * Mengikat gestur usap kiri/kanan pada layar sentuh HP
 */
function attachHorizontalSwipe(element, onSwipeLeft, onSwipeRight, threshold = 48) {
  if (!element) return;
  let startX = 0;
  let startY = 0;

  element.addEventListener(
    "touchstart",
    (event) => {
      startX = event.changedTouches[0].clientX;
      startY = event.changedTouches[0].clientY;
    },
    { passive: true }
  );

  element.addEventListener(
    "touchend",
    (event) => {
      const diffX = event.changedTouches[0].clientX - startX;
      const diffY = event.changedTouches[0].clientY - startY;
      if (Math.abs(diffX) < threshold || Math.abs(diffX) <= Math.abs(diffY)) return;
      if (diffX < 0) {
        onSwipeLeft();
      } else {
        onSwipeRight();
      }
    },
    { passive: true }
  );
}

/**
 * Otomatis menjeda video lain dan musik latar saat salah satu video diputar di halaman4.html
 */
function initVideoPlayers() {
  const videos = Array.from(document.querySelectorAll(".video-card video"));
  const bgMusic = document.getElementById("bg-music");
  if (!videos.length) return;

  videos.forEach((video) => {
    video.addEventListener("play", () => {
      if (bgMusic && !bgMusic.paused) {
        bgMusic.pause();
      }
      videos.forEach((other) => {
        if (other !== video && !other.paused) {
          other.pause();
        }
      });
    });
  });
}

/**
 * Mengatur layar pembuka (splash screen) dan tombol musik melayang
 */
function initSplashMusic() {
  const splash = document.getElementById("splash-overlay");
  const enterBtn = document.getElementById("enter-btn");
  const bgMusic = document.getElementById("bg-music");
  const musicToggle = document.getElementById("music-toggle");

  if (!bgMusic || !musicToggle) return;

  function updateToggleUI(isPlaying) {
    musicToggle.textContent = isPlaying ? "⏸️ Jeda Lagu" : "▶️ Putar Lagu";
    musicToggle.classList.toggle("is-playing", isPlaying);
  }

  bgMusic.addEventListener("play", () => {
    updateToggleUI(true);
    sessionStorage.setItem("musicPlaying", "true");
  });

  bgMusic.addEventListener("pause", () => {
    updateToggleUI(false);
    sessionStorage.setItem("musicPlaying", "false");
  });

  window.addEventListener("pagehide", () => {
    if (!Number.isNaN(bgMusic.currentTime)) {
      sessionStorage.setItem("musicTime", String(bgMusic.currentTime));
    }
  });

  const splashEntered = sessionStorage.getItem("splashEntered") === "true";

  if (splash && enterBtn && !splashEntered) {
    document.body.style.overflow = "hidden";

    enterBtn.addEventListener("click", async () => {
      sessionStorage.setItem("splashEntered", "true");
      try {
        await bgMusic.play();
      } catch {
        updateToggleUI(false);
      }

      splash.classList.add("is-hidden");
      document.body.style.overflow = "";
      musicToggle.hidden = false;

      window.setTimeout(() => {
        splash.remove();
      }, 650);
    });
  } else {
    if (splash) {
      splash.remove();
    }
    document.body.style.overflow = "";
    musicToggle.hidden = false;
    const savedTime = parseFloat(sessionStorage.getItem("musicTime") || "0");
    if (savedTime > 0) {
      bgMusic.addEventListener(
        "loadedmetadata",
        () => {
          if (savedTime < bgMusic.duration) {
            bgMusic.currentTime = savedTime;
          }
        },
        { once: true }
      );
    }

    if (sessionStorage.getItem("musicPlaying") === "true") {
      bgMusic.play().catch(() => {
        updateToggleUI(false);
      });
    } else {
      updateToggleUI(false);
    }
  }

  musicToggle.addEventListener("click", async () => {
    if (bgMusic.paused) {
      try {
        await bgMusic.play();
      } catch {
        updateToggleUI(false);
      }
    } else {
      bgMusic.pause();
    }
  });
}
