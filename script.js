/* =========================================================
   Skrip Interaktif - Pesan Terakhir untuk Windy
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initRomanticRevisit();
  initSplashMusic();
  initMobileNav();
  initSinglePageNavigation();
  initVerticalMessages();
  initPageTransitions();
  initMemoryTimeline();
  initFinalSurprise();
  initScrollReveal();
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
  const count = window.innerWidth <= 640 ? 4 : 6;

  for (let i = 0; i < count; i += 1) {
    const el = document.createElement("span");
    el.className = "petal";
    el.textContent = symbols[i % symbols.length];
    el.style.left = `${(i * 15.5 + 6) % 94}%`;
    el.style.fontSize = `${0.85 + (i % 3) * 0.22}rem`;
    el.style.animationDuration = `${13 + (i % 4) * 3}s`;
    el.style.animationDelay = `${-(i * 2.2)}s`;
    container.appendChild(el);
  }

  document.body.prepend(container);
}

/**
 * Mengatur surat cinta digital (amplop pembuka, typing halus, kemunculan bertahap, progres 1/5–5/5) di halaman2.html
 */
function initQuotesPage() {
  const quoteSlides = Array.from(document.querySelectorAll(".quote-slide"));
  const quoteCounterEl = document.getElementById("quote-counter");
  const progressFillEl = document.getElementById("letter-progress-fill");
  const quoteBoxEl = document.getElementById("quote-box");
  const quoteDotsEl = document.getElementById("quote-dots");
  const prevBtn = document.getElementById("prev-quote");
  const nextBtn = document.getElementById("next-quote");
  const envelopeEl = document.getElementById("letter-envelope");
  const openEnvelopeBtn = document.getElementById("open-envelope-btn");
  const letterCard = document.getElementById("love-letter-card");
  const letterHeartsEl = document.getElementById("letter-hearts");

  if (!quoteSlides.length || !prevBtn || !nextBtn) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let currentIndex = 0;
  const dotButtons = [];
  let activeTimers = [];

  function clearSlideTimers() {
    activeTimers.forEach((id) => window.clearTimeout(id));
    activeTimers = [];
  }

  function getSlideBlocks(slide) {
    const blocks = [];
    slide.querySelectorAll(".quote-text").forEach((qt) => {
      const paragraphs = qt.querySelectorAll("p");
      if (paragraphs.length) {
        paragraphs.forEach((p) => blocks.push(p));
      } else {
        blocks.push(qt);
      }
    });
    return blocks;
  }

  // Simpan teks asli tiap paragraf/kutipan agar animasi typing tidak pernah merusak isi pesan
  quoteSlides.forEach((slide) => {
    getSlideBlocks(slide).forEach((block) => {
      block.dataset.fullText = block.textContent.trim();
    });
  });

  if (letterHeartsEl && !reducedMotion) {
    const heartCount = window.innerWidth <= 640 ? 6 : 10;
    for (let i = 0; i < heartCount; i += 1) {
      const heart = document.createElement("span");
      heart.className = "letter-heart-particle";
      heart.textContent = i % 2 === 0 ? "♥" : "♡";
      heart.style.left = `${(i * 10.2 + 5) % 94}%`;
      heart.style.fontSize = `${0.85 + (i % 3) * 0.25}rem`;
      heart.style.animationDuration = `${8 + (i % 4) * 2.2}s`;
      heart.style.animationDelay = `${-(i * 1.4)}s`;
      letterHeartsEl.appendChild(heart);
    }
  }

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

  function animateSlideText(slide) {
    clearSlideTimers();
    const blocks = getSlideBlocks(slide);
    if (!blocks.length) return;

    blocks.forEach((block) => {
      if (block.dataset.fullText !== undefined) {
        block.textContent = block.dataset.fullText;
      }
      block.classList.remove("letter-line-reveal", "is-shown");
    });

    if (reducedMotion) return;

    // Efek typing halus pada baris pembuka pesan, diikuti kemunculan bertahap paragraf berikutnya
    const firstBlock = blocks[0];
    const leadText = firstBlock.dataset.fullText || firstBlock.textContent;
    const isShortLead = leadText.length <= 120;

    if (isShortLead) {
      firstBlock.textContent = "";
      let pos = 0;
      const stepMs = leadText.length > 60 ? 22 : 30;
      const typeChar = () => {
        if (slide.hidden) {
          firstBlock.textContent = leadText;
          return;
        }
        pos += 1;
        firstBlock.textContent = leadText.slice(0, pos);
        if (pos < leadText.length) {
          activeTimers.push(window.setTimeout(typeChar, stepMs));
        }
      };
      activeTimers.push(window.setTimeout(typeChar, 90));
    } else {
      firstBlock.classList.add("letter-line-reveal");
      activeTimers.push(window.setTimeout(() => firstBlock.classList.add("is-shown"), 60));
    }

    const baseDelay = isShortLead ? Math.min(leadText.length * 24 + 140, 1200) : 220;
    blocks.slice(1).forEach((block, idx) => {
      block.classList.add("letter-line-reveal");
      const timerId = window.setTimeout(() => {
        block.classList.add("is-shown");
      }, baseDelay + idx * 170);
      activeTimers.push(timerId);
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
        quoteCounterEl.textContent = `${currentIndex + 1} / ${quoteSlides.length}`;
      }
      if (progressFillEl) {
        progressFillEl.style.width = `${((currentIndex + 1) / quoteSlides.length) * 100}%`;
      }
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex === quoteSlides.length - 1;

      const activeSlide = quoteSlides[currentIndex];
      if (activeSlide && (!letterCard || !letterCard.classList.contains("is-locked"))) {
        animateSlideText(activeSlide);
      }
    };

    if (!animate || !quoteBoxEl) {
      updateContent();
      return;
    }

    clearSlideTimers();
    quoteBoxEl.classList.add("is-changing");
    window.setTimeout(() => {
      updateContent();
      quoteBoxEl.classList.remove("is-changing");
    }, 220);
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
    if (letterCard && letterCard.classList.contains("is-locked")) return;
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

  // Amplop pembuka surat saat halaman pesan dibuka pertama kali
  if (envelopeEl && openEnvelopeBtn && letterCard) {
    let envelopeOpening = false;
    renderQuote(false);

    openEnvelopeBtn.addEventListener("click", () => {
      if (envelopeOpening) return;
      envelopeOpening = true;

      if (reducedMotion) {
        envelopeEl.remove();
        letterCard.classList.remove("is-locked");
        renderQuote(false);
        return;
      }

      envelopeEl.classList.add("is-opening");
      window.setTimeout(() => {
        envelopeEl.classList.add("is-fading-out");
      }, 620);

      window.setTimeout(() => {
        envelopeEl.remove();
        letterCard.classList.remove("is-locked");
        letterCard.classList.add("is-entering");
        renderQuote(false);
      }, 1020);
    });
  } else {
    renderQuote(false);
  }
}

/**
 * Mengatur filter kategori dan modal perbesaran foto (lightbox) dengan geser kiri/kanan di halaman3.html
 */
function initGalleryLightbox() {
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const mainGallery = document.getElementById("main-gallery");
  const favoriteSection = document.getElementById("favorite-section");
  const galleryStatus = document.getElementById("gallery-status");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const closeBtn = document.getElementById("lightbox-close");
  const prevPhotoBtn = document.getElementById("lightbox-prev");
  const nextPhotoBtn = document.getElementById("lightbox-next");

  if (!galleryItems.length || !lightbox || !lightboxImg || !closeBtn) return;

  let activeIndex = 0;
  let filterTimerId = 0;

  function getVisibleItems() {
    return galleryItems.filter((item) => !item.hidden && !item.closest("[hidden]"));
  }

  function showLightboxAt(index, animateSwitch = false) {
    const visible = getVisibleItems();
    if (!visible.length) return;
    activeIndex = (index + visible.length) % visible.length;
    const item = visible[activeIndex];
    const img = item.querySelector("img");
    const captionEl = item.querySelector(".gallery-caption");
    if (!img) return;

    const applyPhoto = () => {
      lightboxImg.src = img.getAttribute("src");
      lightboxImg.alt = img.getAttribute("alt") || "";
      lightboxCaption.textContent = captionEl ? captionEl.textContent.trim() : lightboxImg.alt;
      if (lightboxCounter) {
        lightboxCounter.textContent = `${activeIndex + 1} dari ${visible.length}`;
      }
      lightboxImg.classList.remove("is-switching");
    };

    if (!animateSwitch) {
      applyPhoto();
      return;
    }

    lightboxImg.classList.add("is-switching");
    window.setTimeout(applyPhoto, 140);
  }

  function openLightboxForItem(item) {
    const visible = getVisibleItems();
    const index = visible.indexOf(item);
    if (index === -1) return;
    showLightboxAt(index, false);
    document.body.style.overflow = "hidden";
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    window.setTimeout(() => {
      if (!lightbox.classList.contains("is-open")) {
        lightboxImg.src = "";
      }
    }, 280);
  }

  const categoryLabels = {
    all: "Menampilkan semua 18 foto kenangan",
    photobooth: "Menampilkan 6 foto momen Photo Booth",
    "kebun-raya": "Menampilkan 3 foto momen Kebun Raya Bogor",
    makan: "Menampilkan 6 foto momen Makan Bersama",
    favorit: "Menampilkan 3 foto Terfavorit"
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.getAttribute("data-filter");
      filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));

      window.clearTimeout(filterTimerId);
      if (mainGallery) mainGallery.classList.add("is-filtering");
      if (favoriteSection) favoriteSection.classList.add("is-filtering");

      filterTimerId = window.setTimeout(() => {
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
          if (!item.hidden) {
            item.classList.add("is-visible");
          }
        });

        if (favoriteSection && !favoriteSection.hidden) {
          favoriteSection.querySelectorAll(".reveal-on-scroll").forEach((el) => {
            el.classList.add("is-visible");
          });
        }

        if (galleryStatus) {
          galleryStatus.textContent = categoryLabels[category] || "";
        }

        if (mainGallery) mainGallery.classList.remove("is-filtering");
        if (favoriteSection) favoriteSection.classList.remove("is-filtering");
      }, 170);
    });
  });

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightboxForItem(item));
  });

  if (prevPhotoBtn) {
    prevPhotoBtn.addEventListener("click", () => showLightboxAt(activeIndex - 1, true));
  }
  if (nextPhotoBtn) {
    nextPhotoBtn.addEventListener("click", () => showLightboxAt(activeIndex + 1, true));
  }

  const randomPhotoBtn = document.getElementById("random-photo-btn");
  if (randomPhotoBtn) {
    randomPhotoBtn.addEventListener("click", () => {
      const visible = getVisibleItems();
      const pool = visible.length ? visible : galleryItems;
      if (!pool.length) return;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (pick.hidden) {
        const allBtn = filterButtons.find((b) => b.getAttribute("data-filter") === "all");
        if (allBtn) allBtn.click();
        window.setTimeout(() => openLightboxForItem(pick), 220);
      } else {
        openLightboxForItem(pick);
      }
    });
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
      showLightboxAt(activeIndex - 1, true);
    } else if (event.key === "ArrowRight") {
      showLightboxAt(activeIndex + 1, true);
    }
  });

  attachHorizontalSwipe(
    lightbox,
    () => {
      if (lightbox.classList.contains("is-open")) showLightboxAt(activeIndex + 1, true);
    },
    () => {
      if (lightbox.classList.contains("is-open")) showLightboxAt(activeIndex - 1, true);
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
 * Format detik menjadi mm:ss
 */
function formatMediaTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

/**
 * Mengatur pemutar video cinematic utama, kontrol play/pause/volume/fullscreen, dan daftar thumbnail di halaman4.html
 */
function initVideoPlayers() {
  const mainVideo = document.getElementById("main-video");
  const playerBox = document.getElementById("cinema-player-box");
  const cinemaScreen = document.getElementById("cinema-screen");
  const centerPlayBtn = document.getElementById("cinema-center-play");
  const playBtn = document.getElementById("video-play-btn");
  const seekBar = document.getElementById("video-seek");
  const currentTimeEl = document.getElementById("video-current-time");
  const durationEl = document.getElementById("video-duration");
  const muteBtn = document.getElementById("video-mute-btn");
  const volumeBar = document.getElementById("video-volume");
  const fullscreenBtn = document.getElementById("video-fullscreen-btn");
  const episodeEl = document.getElementById("cinema-episode");
  const titleEl = document.getElementById("cinema-title");
  const captionEl = document.getElementById("cinema-caption");
  const statusEl = document.getElementById("cinema-video-status");
  const thumbCards = Array.from(document.querySelectorAll(".video-thumb-card"));
  const bgMusic = document.getElementById("bg-music");

  if (!mainVideo) return;

  let isSeeking = false;
  let switchTimerId = 0;

  function syncPlayState() {
    const isPaused = mainVideo.paused || mainVideo.ended;
    if (playBtn) {
      playBtn.innerHTML = isPaused ? "&#9654; Putar" : "&#10074;&#10074; Jeda";
      playBtn.setAttribute("aria-label", isPaused ? "Putar video" : "Jeda video");
    }
    if (centerPlayBtn) {
      centerPlayBtn.classList.toggle("is-hidden", !isPaused);
    }
  }

  function syncVolumeState() {
    const muted = mainVideo.muted || mainVideo.volume === 0;
    if (muteBtn) {
      muteBtn.textContent = muted ? "🔇" : "🔊";
      muteBtn.setAttribute("aria-label", muted ? "Nyalakan suara" : "Bisukan suara");
    }
    if (volumeBar) {
      volumeBar.value = String(mainVideo.muted ? 0 : mainVideo.volume);
    }
  }

  function togglePlay() {
    if (mainVideo.paused || mainVideo.ended) {
      mainVideo.play().catch(() => {
        syncPlayState();
      });
    } else {
      mainVideo.pause();
    }
  }

  mainVideo.addEventListener("play", () => {
    if (bgMusic && !bgMusic.paused) {
      bgMusic.pause();
    }
    syncPlayState();
  });

  mainVideo.addEventListener("pause", syncPlayState);
  mainVideo.addEventListener("ended", syncPlayState);
  mainVideo.addEventListener("volumechange", syncVolumeState);

  mainVideo.addEventListener("loadstart", () => {
    if (statusEl && mainVideo.readyState === 0) {
      statusEl.textContent = "Memuat video...";
      statusEl.hidden = false;
    }
  });

  mainVideo.addEventListener("waiting", () => {
    if (statusEl) {
      statusEl.textContent = "Buffering video...";
      statusEl.hidden = false;
    }
  });

  mainVideo.addEventListener("canplay", () => {
    if (statusEl) statusEl.hidden = true;
  });

  mainVideo.addEventListener("loadedmetadata", () => {
    if (statusEl) statusEl.hidden = true;
    if (durationEl) {
      durationEl.textContent = formatMediaTime(mainVideo.duration);
    }
    if (seekBar) {
      seekBar.value = "0";
    }
    if (currentTimeEl) {
      currentTimeEl.textContent = "00:00";
    }
  });

  mainVideo.addEventListener("error", () => {
    if (statusEl) {
      statusEl.textContent = "Video sedang tidak dapat dimuat. Silakan pilih klip lain atau coba tekan Putar lagi.";
      statusEl.hidden = false;
    }
    syncPlayState();
  });

  mainVideo.addEventListener("timeupdate", () => {
    if (isSeeking || !Number.isFinite(mainVideo.duration) || mainVideo.duration <= 0) return;
    if (currentTimeEl) {
      currentTimeEl.textContent = formatMediaTime(mainVideo.currentTime);
    }
    if (seekBar) {
      seekBar.value = String((mainVideo.currentTime / mainVideo.duration) * 100);
    }
  });

  mainVideo.addEventListener("click", togglePlay);
  if (centerPlayBtn) centerPlayBtn.addEventListener("click", togglePlay);
  if (playBtn) playBtn.addEventListener("click", togglePlay);

  if (seekBar) {
    seekBar.addEventListener("input", () => {
      isSeeking = true;
      if (Number.isFinite(mainVideo.duration) && mainVideo.duration > 0) {
        const previewTime = (parseFloat(seekBar.value) / 100) * mainVideo.duration;
        if (currentTimeEl) currentTimeEl.textContent = formatMediaTime(previewTime);
      }
    });
    seekBar.addEventListener("change", () => {
      if (Number.isFinite(mainVideo.duration) && mainVideo.duration > 0) {
        mainVideo.currentTime = (parseFloat(seekBar.value) / 100) * mainVideo.duration;
      }
      isSeeking = false;
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener("click", () => {
      if (mainVideo.muted || mainVideo.volume === 0) {
        mainVideo.muted = false;
        if (mainVideo.volume === 0) mainVideo.volume = 0.8;
      } else {
        mainVideo.muted = true;
      }
    });
  }

  if (volumeBar) {
    volumeBar.addEventListener("input", () => {
      const val = parseFloat(volumeBar.value);
      mainVideo.volume = val;
      mainVideo.muted = val === 0;
    });
  }

  if (fullscreenBtn) {
    fullscreenBtn.addEventListener("click", () => {
      const fsElement = document.fullscreenElement || document.webkitFullscreenElement;
      if (fsElement) {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
        return;
      }

      const fsTarget = playerBox || cinemaScreen;
      if (fsTarget && fsTarget.requestFullscreen) {
        fsTarget.requestFullscreen().catch(() => {
          if (mainVideo.webkitEnterFullscreen) mainVideo.webkitEnterFullscreen();
        });
      } else if (fsTarget && fsTarget.webkitRequestFullscreen) {
        fsTarget.webkitRequestFullscreen();
      } else if (mainVideo.webkitEnterFullscreen) {
        mainVideo.webkitEnterFullscreen();
      }
    });
  }

  thumbCards.forEach((card) => {
    card.addEventListener("click", () => {
      const src = card.getAttribute("data-src");
      if (!src) return;
      if (card.classList.contains("is-active")) {
        togglePlay();
        return;
      }

      thumbCards.forEach((item) => item.classList.toggle("is-active", item === card));

      const encodedSrc = encodeURI(src);

      mainVideo.pause();
      syncPlayState();
      if (statusEl) {
        statusEl.textContent = "Memuat video...";
        statusEl.hidden = false;
      }

      window.clearTimeout(switchTimerId);
      if (cinemaScreen) cinemaScreen.classList.add("is-switching");

      switchTimerId = window.setTimeout(() => {
        const poster = card.getAttribute("data-poster");
        if (poster) {
          mainVideo.setAttribute("poster", poster);
        } else {
          mainVideo.removeAttribute("poster");
        }
        mainVideo.src = encodedSrc;
        mainVideo.load();

        if (episodeEl) episodeEl.textContent = card.getAttribute("data-episode") || "";
        if (titleEl) titleEl.textContent = card.getAttribute("data-title") || "";
        if (captionEl) captionEl.textContent = card.getAttribute("data-caption") || "";

        if (cinemaScreen) cinemaScreen.classList.remove("is-switching");

        mainVideo.play().catch(() => {
          syncPlayState();
        });

        const stage = document.getElementById("cinema-stage");
        if (stage && window.innerWidth <= 768) {
          stage.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 140);
    });
  });

  const randomVideoBtn = document.getElementById("random-video-btn");
  if (randomVideoBtn && thumbCards.length > 1) {
    randomVideoBtn.addEventListener("click", () => {
      const candidates = thumbCards.filter((card) => !card.classList.contains("is-active"));
      const chosen = candidates[Math.floor(Math.random() * candidates.length)];
      if (chosen) {
        chosen.click();
        const stage = document.getElementById("cinema-stage");
        if (stage) stage.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  syncPlayState();
  syncVolumeState();
}

/**
 * Mengatur layar pembuka (splash screen) dan Dynamic Glassmorphism Music Player
 */
function initSplashMusic() {
  const splash = document.getElementById("splash-overlay");
  const enterBtn = document.getElementById("enter-btn");
  const bgMusic = document.getElementById("bg-music");
  const legacyToggle = document.getElementById("music-toggle");

  if (!bgMusic || !legacyToggle) return;

  // Bangun Dynamic Glassmorphism Music Player menggantikan tombol sederhana lama
  const player = document.createElement("aside");
  player.id = "music-player";
  player.className = "music-player";
  player.hidden = true;
  player.setAttribute("role", "region");
  player.setAttribute("aria-label", "Pemutar musik latar");
  player.innerHTML = `
    <div class="music-player-top">
      <div class="music-disc-wrap" aria-hidden="true">
        <img src="assets/foto-utama.jpg" alt="" class="music-disc">
        <span class="music-disc-center"></span>
      </div>
      <div class="music-meta">
        <p class="music-title">Our Song &bull; Windy</p>
        <div class="music-status-row">
          <span class="music-status-dot" aria-hidden="true"></span>
          <span id="music-status-text" class="music-status-text">Musik Dijeda</span>
        </div>
      </div>
      <div class="music-visualizer" aria-hidden="true">
        <span class="viz-bar"></span>
        <span class="viz-bar"></span>
        <span class="viz-bar"></span>
        <span class="viz-bar"></span>
        <span class="viz-bar"></span>
        <span class="viz-bar"></span>
        <span class="viz-bar"></span>
      </div>
      <button id="music-mini-play" type="button" class="music-mini-play" aria-label="Putar atau jeda musik">&#9654;</button>
      <button id="music-min-btn" type="button" class="music-min-btn" aria-label="Perkecil pemutar musik">&#9662;</button>
    </div>
    <div class="music-player-body">
      <div class="music-progress-row">
        <span id="music-current" class="music-time">00:00</span>
        <input id="music-seek" type="range" class="music-range music-seek" min="0" max="100" value="0" step="0.1" aria-label="Progres durasi lagu">
        <span id="music-duration" class="music-time">00:00</span>
      </div>
      <div class="music-controls-row">
        <button id="music-play-btn" type="button" class="music-play-btn" aria-label="Putar lagu">&#9654; Putar</button>
        <div class="music-vol-group">
          <button id="music-mute-btn" type="button" class="music-mute-btn" aria-label="Bisukan musik">🔊</button>
          <input id="music-volume" type="range" class="music-range music-vol-slider" min="0" max="1" step="0.05" value="0.85" aria-label="Volume musik">
        </div>
      </div>
    </div>
  `;
  legacyToggle.replaceWith(player);

  const statusTextEl = document.getElementById("music-status-text");
  const playBtn = document.getElementById("music-play-btn");
  const miniPlayBtn = document.getElementById("music-mini-play");
  const minBtn = document.getElementById("music-min-btn");
  const seekBar = document.getElementById("music-seek");
  const currentEl = document.getElementById("music-current");
  const durationEl = document.getElementById("music-duration");
  const muteBtn = document.getElementById("music-mute-btn");
  const volumeBar = document.getElementById("music-volume");
  const vizBars = Array.from(player.querySelectorAll(".viz-bar"));

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let isSeeking = false;
  let vizRafId = 0;
  let lastVizTick = 0;
  let lastSavedTick = 0;

  // Pulihkan preferensi volume & mode ringkas antarhalaman
  const savedVol = parseFloat(sessionStorage.getItem("musicVolume") || "0.85");
  bgMusic.volume = Number.isFinite(savedVol) ? Math.min(1, Math.max(0, savedVol)) : 0.85;
  bgMusic.muted = sessionStorage.getItem("musicMuted") === "true";

  function applyMinimized(minimized) {
    player.classList.toggle("is-minimized", minimized);
    minBtn.textContent = minimized ? "▴" : "▾";
    minBtn.setAttribute("aria-label", minimized ? "Perbesar pemutar musik" : "Perkecil pemutar musik");
    sessionStorage.setItem("musicMinimized", minimized ? "true" : "false");
  }

  applyMinimized(sessionStorage.getItem("musicMinimized") === "true");

  function drawVisualizer(now = 0) {
    if (bgMusic.paused || reducedMotion || document.hidden) {
      vizBars.forEach((bar) => {
        bar.style.height = "4px";
      });
      vizRafId = 0;
      return;
    }

    if (now - lastVizTick >= 80) {
      lastVizTick = now;
      const t = bgMusic.currentTime * 5.2;
      const maxH = player.classList.contains("is-minimized") ? 14 : 20;
      vizBars.forEach((bar, i) => {
        const wave = Math.abs(Math.sin(t + i * 0.85) * 0.65 + Math.cos(t * 0.7 - i * 1.1) * 0.35);
        bar.style.height = `${Math.round(4 + wave * (maxH - 4))}px`;
      });
    }
    vizRafId = window.requestAnimationFrame(drawVisualizer);
  }

  function updateToggleUI(isPlaying) {
    player.classList.toggle("is-playing", isPlaying);
    statusTextEl.textContent = isPlaying ? "Sedang Diputar" : "Musik Dijeda";
    playBtn.innerHTML = isPlaying ? "&#10074;&#10074; Jeda" : "&#9654; Putar";
    playBtn.setAttribute("aria-label", isPlaying ? "Jeda lagu" : "Putar lagu");
    miniPlayBtn.innerHTML = isPlaying ? "&#10074;&#10074;" : "&#9654;";
    miniPlayBtn.setAttribute("aria-label", isPlaying ? "Jeda lagu" : "Putar lagu");

    if (isPlaying && !reducedMotion && !vizRafId) {
      vizRafId = window.requestAnimationFrame(drawVisualizer);
    } else if (!isPlaying) {
      if (vizRafId) {
        window.cancelAnimationFrame(vizRafId);
        vizRafId = 0;
      }
      vizBars.forEach((bar) => {
        bar.style.height = "4px";
      });
    }
  }

  function syncVolumeUI() {
    const isMuted = bgMusic.muted || bgMusic.volume === 0;
    muteBtn.textContent = isMuted ? "🔇" : "🔊";
    muteBtn.setAttribute("aria-label", isMuted ? "Nyalakan suara musik" : "Bisukan musik");
    volumeBar.value = String(bgMusic.muted ? 0 : bgMusic.volume);
  }

  function syncDurationAndProgress() {
    if (Number.isFinite(bgMusic.duration) && bgMusic.duration > 0) {
      durationEl.textContent = formatMediaTime(bgMusic.duration);
      if (!isSeeking) {
        currentEl.textContent = formatMediaTime(bgMusic.currentTime);
        seekBar.value = String((bgMusic.currentTime / bgMusic.duration) * 100);
      }
    }
  }

  bgMusic.addEventListener("play", () => {
    updateToggleUI(true);
    sessionStorage.setItem("musicPlaying", "true");
  });

  bgMusic.addEventListener("pause", () => {
    updateToggleUI(false);
    sessionStorage.setItem("musicPlaying", "false");
  });

  bgMusic.addEventListener("volumechange", () => {
    document.addEventListener("visibilitychange", () => {
    document.body.classList.toggle("is-page-hidden", document.hidden);
    if (!document.hidden && !bgMusic.paused && !reducedMotion && !vizRafId) {
      vizRafId = window.requestAnimationFrame(drawVisualizer);
    }
  });

  syncVolumeUI();
    sessionStorage.setItem("musicVolume", String(bgMusic.volume));
    sessionStorage.setItem("musicMuted", bgMusic.muted ? "true" : "false");
  });

  bgMusic.addEventListener("loadedmetadata", syncDurationAndProgress);
  bgMusic.addEventListener("timeupdate", () => {
    syncDurationAndProgress();
    const now = Date.now();
    if (now - lastSavedTick > 500 && !Number.isNaN(bgMusic.currentTime)) {
      sessionStorage.setItem("musicTime", String(bgMusic.currentTime));
      lastSavedTick = now;
    }
  });

  window.addEventListener("pagehide", () => {
    if (!Number.isNaN(bgMusic.currentTime)) {
      sessionStorage.setItem("musicTime", String(bgMusic.currentTime));
    }
  });

  async function toggleMusicPlay() {
    if (bgMusic.paused) {
      try {
        await bgMusic.play();
      } catch {
        updateToggleUI(false);
      }
    } else {
      bgMusic.pause();
    }
  }

  playBtn.addEventListener("click", toggleMusicPlay);
  miniPlayBtn.addEventListener("click", toggleMusicPlay);
  minBtn.addEventListener("click", () => {
    applyMinimized(!player.classList.contains("is-minimized"));
  });

  seekBar.addEventListener("input", () => {
    isSeeking = true;
    if (Number.isFinite(bgMusic.duration) && bgMusic.duration > 0) {
      const previewSec = (parseFloat(seekBar.value) / 100) * bgMusic.duration;
      currentEl.textContent = formatMediaTime(previewSec);
    }
  });

  seekBar.addEventListener("change", () => {
    if (Number.isFinite(bgMusic.duration) && bgMusic.duration > 0) {
      bgMusic.currentTime = (parseFloat(seekBar.value) / 100) * bgMusic.duration;
      sessionStorage.setItem("musicTime", String(bgMusic.currentTime));
    }
    isSeeking = false;
  });

  muteBtn.addEventListener("click", () => {
    if (bgMusic.muted || bgMusic.volume === 0) {
      bgMusic.muted = false;
      if (bgMusic.volume === 0) bgMusic.volume = 0.85;
    } else {
      bgMusic.muted = true;
    }
  });

  volumeBar.addEventListener("input", () => {
    const val = parseFloat(volumeBar.value);
    bgMusic.volume = val;
    bgMusic.muted = val === 0;
  });

  document.addEventListener("visibilitychange", () => {
    document.body.classList.toggle("is-page-hidden", document.hidden);
    if (!document.hidden && !bgMusic.paused && !reducedMotion && !vizRafId) {
      vizRafId = window.requestAnimationFrame(drawVisualizer);
    }
  });

  syncVolumeUI();
  syncDurationAndProgress();

  const splashEntered = sessionStorage.getItem("splashEntered") === "true";

  if (splash && enterBtn && !splashEntered) {
    document.body.style.overflow = "hidden";
    initOpeningEffects(splash);

    enterBtn.addEventListener("click", async () => {
      sessionStorage.setItem("splashEntered", "true");
      try {
        await bgMusic.play();
      } catch {
        updateToggleUI(false);
      }

      document.body.classList.add("is-entering-site");
      splash.classList.add("is-hidden");
      document.body.style.overflow = "";
      player.hidden = false;

      window.setTimeout(() => {
        splash.remove();
      }, 950);
    });
  } else {
    if (splash) {
      splash.remove();
    }
    document.body.style.overflow = "";
    player.hidden = false;

    const savedTime = parseFloat(sessionStorage.getItem("musicTime") || "0");
    const restoreSavedPosition = () => {
      if (savedTime > 0 && Number.isFinite(bgMusic.duration) && savedTime < bgMusic.duration) {
        bgMusic.currentTime = savedTime;
        syncDurationAndProgress();
      }
    };

    if (savedTime > 0) {
      if (bgMusic.readyState >= 1) {
        restoreSavedPosition();
      } else {
        bgMusic.addEventListener("loadedmetadata", restoreSavedPosition, { once: true });
      }
    }

    if (sessionStorage.getItem("musicPlaying") === "true") {
      bgMusic.play().catch(() => {
        updateToggleUI(false);
      });
    } else {
      updateToggleUI(false);
    }
  }
}

/**
 * Efek cinematic romantic untuk layar pembuka di index.html:
 * partikel hati/cahaya/kelopak bunga, typing effect, cursor glow, dan klik interaktif
 */
function initOpeningEffects(splash) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ambiance = document.getElementById("splash-ambiance");
  const typingEl = document.getElementById("splash-typing");
  const cursorCaret = splash.querySelector(".typing-cursor");
  const cursorGlow = document.getElementById("cursor-glow");

  if (typingEl) {
    const visitCount = parseInt(localStorage.getItem("windyVisitCount") || "1", 10);
    const openingLines = [
      typingEl.getAttribute("data-text") || "",
      "Jatuh cinta padamu adalah ketidaksengajaan yang jauh lebih indah dari ribuan hal yang pernah kurencanakan.",
      "Dunia tidak perlu tahu kamu siapa, tapi dunia harus tahu kamu istimewa.",
      "Mekarlah yang indah yaaa, meski nantinya layu kamu tetaplah bunga yang indah.",
      "Hal-hal sederhana yang dirawat dengan tulus akan selalu punya tempat spesial di dalam hati."
    ];
    const fullText = openingLines[(Math.max(1, visitCount) - 1) % openingLines.length];
    if (reducedMotion) {
      typingEl.textContent = fullText;
      if (cursorCaret) cursorCaret.classList.add("is-done");
    } else {
      let charIndex = 0;
      const typeNext = () => {
        if (!document.body.contains(splash)) return;
        charIndex += 1;
        typingEl.textContent = fullText.slice(0, charIndex);
        if (charIndex < fullText.length) {
          const delay = fullText[charIndex - 1] === "," ? 95 : 38;
          window.setTimeout(typeNext, delay);
        } else if (cursorCaret) {
          cursorCaret.classList.add("is-done");
        }
      };
      window.setTimeout(typeNext, 450);
    }
  }

  if (ambiance && !reducedMotion) {
    const fragment = document.createDocumentFragment();
    const isMobile = window.innerWidth <= 640;
    const heartCount = isMobile ? 3 : 7;
    const lightCount = isMobile ? 4 : 10;
    const petalCount = isMobile ? 3 : 7;

    for (let i = 0; i < heartCount; i += 1) {
      const heart = document.createElement("span");
      heart.className = "splash-particle splash-particle--heart";
      heart.textContent = i % 2 === 0 ? "♥" : "♡";
      heart.style.left = `${(i * 10.5 + 4) % 94}%`;
      heart.style.fontSize = `${0.85 + (i % 4) * 0.28}rem`;
      heart.style.animationDuration = `${11 + (i % 5) * 2.5}s`;
      heart.style.animationDelay = `${-(i * 1.6)}s`;
      fragment.appendChild(heart);
    }

    for (let i = 0; i < lightCount; i += 1) {
      const light = document.createElement("span");
      light.className = "splash-particle splash-particle--light";
      const size = 6 + (i % 4) * 4;
      light.style.width = `${size}px`;
      light.style.height = `${size}px`;
      light.style.left = `${(i * 7.7 + 3) % 96}%`;
      light.style.animationDuration = `${9 + (i % 6) * 2.2}s`;
      light.style.animationDelay = `${-(i * 1.3)}s`;
      fragment.appendChild(light);
    }

    for (let i = 0; i < petalCount; i += 1) {
      const petal = document.createElement("span");
      petal.className = "splash-particle splash-particle--petal";
      petal.style.left = `${(i * 9.8 + 6) % 95}%`;
      petal.style.animationDuration = `${10 + (i % 5) * 2.4}s`;
      petal.style.animationDelay = `${-(i * 1.8)}s`;
      fragment.appendChild(petal);
    }

    ambiance.appendChild(fragment);
  }

  if (cursorGlow && !reducedMotion && window.matchMedia("(pointer: fine)").matches) {
    let rafId = 0;
    let pointerX = 0;
    let pointerY = 0;

    splash.addEventListener("pointermove", (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      cursorGlow.classList.add("is-active");
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          cursorGlow.style.transform = `translate3d(${pointerX - 140}px, ${pointerY - 140}px, 0)`;
          rafId = 0;
        });
      }
    });

    splash.addEventListener("pointerleave", () => {
      cursorGlow.classList.remove("is-active");
    });
  }

  if (!reducedMotion) {
    splash.addEventListener("pointerdown", (event) => {
      spawnClickEffect(splash, event.clientX, event.clientY);
    });
  }
}

/**
 * Menu hamburger responsif untuk layar HP
 */
function initMobileNav() {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;

  function setOpen(open) {
    menu.classList.toggle("is-open", open);
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
  }

  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    setOpen(!menu.classList.contains("is-open"));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("click", (event) => {
    if (menu.classList.contains("is-open") && !menu.contains(event.target) && !toggle.contains(event.target)) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      setOpen(false);
    }
  });
}

/**
 * Animasi transisi fade halus saat berpindah halaman
 */
function initPageTransitions() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  window.addEventListener("pageshow", () => {
    document.body.classList.remove("is-leaving-page");
  });

  if (reducedMotion) return;

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link) return;
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.target === "_blank" || link.hasAttribute("download")) return;

    const rawHref = link.getAttribute("href");
    if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) return;

    let targetUrl;
    try {
      targetUrl = new URL(link.href, window.location.href);
    } catch {
      return;
    }

    if (targetUrl.origin !== window.location.origin) return;
    if (targetUrl.pathname === window.location.pathname && targetUrl.hash) return;

    event.preventDefault();

    const bgMusic = document.getElementById("bg-music");
    if (bgMusic && !Number.isNaN(bgMusic.currentTime)) {
      sessionStorage.setItem("musicTime", String(bgMusic.currentTime));
    }

    document.body.classList.add("is-leaving-page");
    window.setTimeout(() => {
      window.location.href = targetUrl.href;
    }, 240);
  });
}

/**
 * Efek scroll reveal lembut ketika elemen konten masuk ke layar
 */
function initScrollReveal() {
  const targets = Array.from(
    document.querySelectorAll(
      ".page-header, .hero-card, .message-vertical-card, .quote-card:not(.love-letter-card), .closing-card:not(.final-letter-card), .music-callout-card, .final-closing-card, .filter-bar, .gallery-item, .cinema-stage, .video-thumb-card, .timeline-item, .favorite-section .section-header, .cinema-playlist-section .section-header, .page-nav-actions"
    )
  );
  if (!targets.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  targets.forEach((el, index) => {
    el.classList.add("reveal-on-scroll");
    if (el.classList.contains("gallery-item") || el.classList.contains("video-thumb-card")) {
      el.style.setProperty("--reveal-delay", `${(index % 3) * 70}ms`);
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

/**
 * Mengatur Our Memory Timeline (Tahap 7): indikator posisi scroll, garis timeline glowing, dan switcher foto
 */
function initMemoryTimeline() {
  const section = document.getElementById("journey-timeline") || document.getElementById("memory-timeline");
  const container = document.getElementById("timeline-container");
  const trackFill = document.getElementById("timeline-track-fill");
  const activeLabelEl = document.getElementById("timeline-active-label");
  const percentEl = document.getElementById("timeline-percent");
  const indicatorFill = document.getElementById("timeline-indicator-fill");
  const navDotsEl = document.getElementById("timeline-nav-dots");
  const items = Array.from(document.querySelectorAll(".timeline-item"));

  if (!section || !container || !items.length) return;

  const navDotButtons = [];

  if (navDotsEl) {
    items.forEach((item, index) => {
      const step = item.getAttribute("data-step") || String(index + 1).padStart(2, "0");
      const label = item.getAttribute("data-label") || `Momen ${step}`;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "timeline-nav-dot";
      btn.textContent = step;
      btn.title = label;
      btn.setAttribute("aria-label", `Lompat ke ${label}`);
      btn.addEventListener("click", () => {
        item.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      navDotsEl.appendChild(btn);
      navDotButtons.push(btn);
    });
  }

  // Thumbnail switcher interaktif di dalam kartu timeline
  items.forEach((item) => {
    const mainImg = item.querySelector(".timeline-media img");
    const thumbBtns = Array.from(item.querySelectorAll(".timeline-thumb-btn"));
    const bodyEl = item.querySelector(".timeline-body");
    if (!mainImg || !thumbBtns.length) return;

    let subEl = item.querySelector(".timeline-subcaption");
    if (!subEl && bodyEl) {
      subEl = document.createElement("p");
      subEl.className = "timeline-subcaption";
      subEl.textContent = thumbBtns[0].getAttribute("data-subcaption") || "";
      bodyEl.appendChild(subEl);
    }

    let switchTimer = 0;

    function selectThumb(btn) {
      const src = btn.getAttribute("data-src");
      const alt = btn.getAttribute("data-alt") || "";
      const subcaption = btn.getAttribute("data-subcaption") || "";
      if (!src) return;

      thumbBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      window.clearTimeout(switchTimer);
      mainImg.removeAttribute("loading");
      mainImg.classList.add("is-switching");
      switchTimer = window.setTimeout(() => {
        mainImg.src = src;
        mainImg.alt = alt;
        if (subEl) subEl.textContent = subcaption;
        mainImg.classList.remove("is-switching");
      }, 140);
    }

    thumbBtns.forEach((btn) => {
      btn.addEventListener("click", () => selectThumb(btn));
    });

    mainImg.style.cursor = "pointer";
    mainImg.addEventListener("click", () => {
      const currentIdx = thumbBtns.findIndex((b) => b.classList.contains("is-active"));
      const nextBtn = thumbBtns[(currentIdx + 1) % thumbBtns.length];
      if (nextBtn) selectThumb(nextBtn);
    });
  });

  let rafPending = false;
  let timelineInView = true;

  if ("IntersectionObserver" in window) {
    const tlObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          timelineInView = entry.isIntersecting;
        });
      },
      { rootMargin: "120px 0px" }
    );
    tlObserver.observe(section);
  }

  function updateTimelineProgress() {
    rafPending = false;
    if (!timelineInView) return;
    const viewportMid = window.innerHeight * 0.48;
    const rect = container.getBoundingClientRect();

    const rawProgress = (viewportMid - rect.top) / Math.max(rect.height, 1);
    const clamped = Math.max(0, Math.min(1, rawProgress));
    const pct = Math.round(clamped * 100);

    if (trackFill) {
      trackFill.style.height = `${pct}%`;
    }

    let activeIndex = 0;
    let bestDistance = Infinity;
    items.forEach((item, index) => {
      const itemRect = item.getBoundingClientRect();
      const itemCenter = itemRect.top + itemRect.height * 0.35;
      const dist = Math.abs(itemCenter - viewportMid);
      if (dist < bestDistance) {
        bestDistance = dist;
        activeIndex = index;
      }
    });

    items.forEach((item, index) => {
      item.classList.toggle("is-active", index === activeIndex);
    });

    navDotButtons.forEach((btn, index) => {
      btn.classList.toggle("is-active", index === activeIndex);
    });

    const activeItem = items[activeIndex];
    const step = activeItem.getAttribute("data-step") || String(activeIndex + 1).padStart(2, "0");
    const label = activeItem.getAttribute("data-label") || "";
    const stepPct = Math.round(((activeIndex + 1) / items.length) * 100);

    if (activeLabelEl) {
      activeLabelEl.textContent = `Momen ${step} / ${String(items.length).padStart(2, "0")} • ${label}`;
    }
    if (percentEl) {
      percentEl.textContent = `${stepPct}%`;
    }
    if (indicatorFill) {
      indicatorFill.style.width = `${stepPct}%`;
    }
  }

  function requestProgressUpdate() {
    if (rafPending) return;
    rafPending = true;
    window.requestAnimationFrame(updateTimelineProgress);
  }

  window.addEventListener("scroll", requestProgressUpdate, { passive: true });
  window.addEventListener("resize", requestProgressUpdate, { passive: true });
  updateTimelineProgress();
}

/**
 * Mengatur Surprise & Final Love Letter (Tahap 8) di halaman5.html
 */
function initFinalSurprise() {
  const envelopeEl = document.getElementById("final-envelope");
  const openBtn = document.getElementById("open-final-envelope");
  const finalCard = document.getElementById("final-letter-card");
  const typingEl = document.getElementById("final-typing-message");
  const ambianceEl = document.getElementById("final-surprise-ambiance");
  const lightBurstEl = document.getElementById("surprise-light-burst");
  const replayBtn = document.getElementById("replay-surprise-btn");

  if (!envelopeEl || !openBtn || !finalCard) return;

  const surpriseStage = envelopeEl.closest(".final-surprise-stage");
  if (surpriseStage && "IntersectionObserver" in window) {
    const stageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          surpriseStage.classList.toggle("is-in-view", entry.isIntersecting);
        });
      },
      { threshold: 0.05 }
    );
    stageObserver.observe(surpriseStage);
  } else if (surpriseStage) {
    surpriseStage.classList.add("is-in-view");
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fullLeadText = typingEl ? typingEl.getAttribute("data-text") || typingEl.textContent.trim() : "";
  const revealSteps = Array.from(finalCard.querySelectorAll(".final-reveal-step"));
  let ambientStarted = false;

  function triggerRoseShower(petalCount = 18) {
    if (!ambianceEl || reducedMotion) return;

    if (lightBurstEl) {
      lightBurstEl.classList.remove("is-active");
      void lightBurstEl.offsetWidth;
      lightBurstEl.classList.add("is-active");
    }

    const fragment = document.createDocumentFragment();
    const isMobile = window.innerWidth <= 640;
    const total = isMobile ? Math.min(petalCount, 12) : petalCount;

    for (let i = 0; i < total; i += 1) {
      const petal = document.createElement("span");
      petal.className = "rose-petal";
      petal.style.left = `${(i * (94 / total) + Math.random() * 6) % 96}%`;
      const dur = 5.5 + (i % 4) * 1.25;
      petal.style.animationDuration = `${dur}s`;
      petal.style.animationDelay = `${(i % 6) * 0.28}s`;
      petal.style.setProperty("--sway", `${(i % 2 === 0 ? 1 : -1) * (24 + (i % 4) * 14)}px`);
      petal.style.setProperty("--spin", `${(i % 2 === 0 ? 1 : -1) * (220 + (i % 3) * 65)}deg`);
      fragment.appendChild(petal);
      window.setTimeout(() => petal.remove(), (dur + 2) * 1000);
    }

    if (!ambientStarted) {
      ambientStarted = true;
      const heartCount = isMobile ? 6 : 10;
      const lightCount = isMobile ? 6 : 10;

      for (let i = 0; i < heartCount; i += 1) {
        const heart = document.createElement("span");
        heart.className = "final-float-heart";
        heart.textContent = i % 2 === 0 ? "♥" : "♡";
        heart.style.left = `${(i * 10.4 + 4) % 94}%`;
        heart.style.fontSize = `${0.9 + (i % 3) * 0.3}rem`;
        heart.style.animationDuration = `${10 + (i % 4) * 2.5}s`;
        heart.style.animationDelay = `${-(i * 1.5)}s`;
        fragment.appendChild(heart);
      }

      for (let i = 0; i < lightCount; i += 1) {
        const light = document.createElement("span");
        light.className = "final-spark-light";
        const size = 6 + (i % 4) * 4;
        light.style.width = `${size}px`;
        light.style.height = `${size}px`;
        light.style.left = `${(i * 9.5 + 6) % 95}%`;
        light.style.animationDuration = `${9 + (i % 5) * 2.2}s`;
        light.style.animationDelay = `${-(i * 1.4)}s`;
        fragment.appendChild(light);
      }
    }

    ambianceEl.appendChild(fragment);
  }

  function revealFinalLetter() {
    if (reducedMotion) {
      if (typingEl) typingEl.textContent = fullLeadText;
      revealSteps.forEach((step) => step.classList.add("is-shown"));
      return;
    }

    if (typingEl && fullLeadText) {
      typingEl.textContent = "";
      let idx = 0;
      const typeNext = () => {
        idx += 1;
        typingEl.textContent = fullLeadText.slice(0, idx);
        if (idx < fullLeadText.length) {
          const delay = fullLeadText[idx - 1] === "." || fullLeadText[idx - 1] === "," ? 75 : 24;
          window.setTimeout(typeNext, delay);
        }
      };
      window.setTimeout(typeNext, 260);
    }

    const baseDelay = 1200;
    revealSteps.forEach((step, index) => {
      window.setTimeout(() => {
        step.classList.add("is-shown");
      }, baseDelay + index * 320);
    });
  }

  let opening = false;
  openBtn.addEventListener("click", () => {
    if (opening) return;
    opening = true;

    triggerRoseShower(20);

    if (reducedMotion) {
      envelopeEl.remove();
      finalCard.classList.remove("is-locked");
      revealFinalLetter();
      return;
    }

    envelopeEl.classList.add("is-opening");
    window.setTimeout(() => {
      envelopeEl.classList.add("is-fading-out");
    }, 640);

    window.setTimeout(() => {
      envelopeEl.remove();
      finalCard.classList.remove("is-locked");
      finalCard.classList.add("is-entering");
      revealFinalLetter();
    }, 1050);
  });

  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      triggerRoseShower(22);
    });
  }
}

/**
 * Mengatur Single Page Scrolling: scroll progress bar, active section spy, tombol back-to-top, dan tombol fokus musik
 */
function initSinglePageNavigation() {
  if (!document.body.classList.contains("single-page")) return;

  const progressFill = document.getElementById("scroll-progress-fill");
  const navPill = document.getElementById("nav-current-pill");
  const navLinks = Array.from(document.querySelectorAll("#nav-menu a[data-section]"));
  const sections = Array.from(document.querySelectorAll(".sp-section[id]"));
  const backToTopBtn = document.getElementById("back-to-top");
  const musicFocusBtn = document.getElementById("music-focus-btn");

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if (musicFocusBtn) {
    musicFocusBtn.addEventListener("click", () => {
      const playBtn = document.getElementById("music-play-btn");
      const miniPlayBtn = document.getElementById("music-mini-play");
      const player = document.getElementById("music-player");
      if (player) player.hidden = false;
      if (playBtn) {
        playBtn.click();
      } else if (miniPlayBtn) {
        miniPlayBtn.click();
      }
    });
  }

  let rafPending = false;
  let cachedDocHeight = 0;
  let cachedSectionTops = [];

  function measureLayout() {
    cachedDocHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    cachedSectionTops = sections.map((sec) => ({
      id: sec.id,
      label: sec.getAttribute("data-nav-label") || "",
      top: sec.offsetTop
    }));
  }

  function updateScrollState() {
    rafPending = false;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const pct = Math.min(100, Math.max(0, Math.round((scrollTop / cachedDocHeight) * 100)));

    if (progressFill) {
      progressFill.style.width = `${pct}%`;
    }

    if (backToTopBtn) {
      backToTopBtn.hidden = scrollTop < 320;
    }

    if (!cachedSectionTops.length) return;
    const probeY = scrollTop + window.innerHeight * 0.3;
    let currentSection = cachedSectionTops[0];
    for (let i = 0; i < cachedSectionTops.length; i += 1) {
      if (cachedSectionTops[i].top <= probeY) {
        currentSection = cachedSectionTops[i];
      }
    }

    const activeId = currentSection.id;
    const label = currentSection.label;
    if (navPill && label) {
      navPill.textContent = label;
    }

    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("data-section") === activeId;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function requestScrollUpdate() {
    if (rafPending) return;
    rafPending = true;
    window.requestAnimationFrame(updateScrollState);
  }

  function onResizeOrLoad() {
    measureLayout();
    requestScrollUpdate();
  }

  measureLayout();
  window.addEventListener("load", onResizeOrLoad);
  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", onResizeOrLoad, { passive: true });
  updateScrollState();
}

/**
 * Sapaan romantis sesuai waktu, penghitung kunjungan hangat, kartu bisikan berganti, & percikan hati
 */
function initRomanticRevisit() {
  const greetingEl = document.getElementById("romantic-greeting");
  const whisperQuoteEl = document.getElementById("whisper-quote");
  const shuffleWhisperBtn = document.getElementById("shuffle-whisper-btn");
  const closingHeartBtn = document.getElementById("closing-heart-btn");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let visits = parseInt(localStorage.getItem("windyVisitCount") || "0", 10);
  if (!sessionStorage.getItem("windyVisitCounted")) {
    visits += 1;
    localStorage.setItem("windyVisitCount", String(visits));
    sessionStorage.setItem("windyVisitCounted", "true");
  }

  if (greetingEl) {
    greetingEl.textContent = "hlow windyyy ♥ • Dibuat tulus untukmu";
  }

  if (whisperQuoteEl && shuffleWhisperBtn) {
    const whispers = [
      '"Mekarlah yang indah yaaa, meski nantinya layu kamu tetaplah bunga yang indah."',
      '"Jatuh cinta padamu adalah ketidaksengajaan yang jauh lebih indah dari ribuan hal yang pernah kurencanakan."',
      '"Dunia tidak perlu tahu kamu siapa, tapi dunia harus tahu kamu istimewa."',
      '"Jangan pernah tinggalkan kewajibanmu seperti salat dan berdoa ya, dan jangan telat makan."',
      '"Semoga langkahmu selalu dimudahkan, selalu dikelilingi oleh hal-hal baik, dan menemukan kebahagiaan yang kamu cari."',
      '"Kalau duniamu lagi tidak baik-baik saja dan ada apa-apa, aku masih di sini kok, Windyyy."',
      '"Semoga kita bertemu di ketidaksengajaan berikutnya yaaa."'
    ];
    let whisperIdx = Math.max(0, (visits - 1) % whispers.length);
    whisperQuoteEl.textContent = whispers[whisperIdx];

    shuffleWhisperBtn.addEventListener("click", () => {
      whisperIdx = (whisperIdx + 1) % whispers.length;
      whisperQuoteEl.classList.add("is-switching");
      window.setTimeout(() => {
        whisperQuoteEl.textContent = whispers[whisperIdx];
        whisperQuoteEl.classList.remove("is-switching");
      }, 190);
    });
  }

  function burstMiniHearts(x, y) {
    if (reducedMotion) return;
    const dirs = [
      [-24, -36],
      [0, -48],
      [24, -34],
      [-14, -18],
      [16, -20]
    ];
    dirs.forEach(([tx, ty], idx) => {
      const h = document.createElement("span");
      h.className = "mini-heart-burst";
      h.textContent = idx % 2 === 0 ? "♥" : "🩷";
      h.style.left = `${x}px`;
      h.style.top = `${y}px`;
      h.style.setProperty("--tx", `${tx}px`);
      h.style.setProperty("--ty", `${ty}px`);
      document.body.appendChild(h);
      window.setTimeout(() => h.remove(), 920);
    });
  }

  if (closingHeartBtn) {
    closingHeartBtn.addEventListener("click", (event) => {
      const rect = closingHeartBtn.getBoundingClientRect();
      const x = event.clientX || rect.left + rect.width / 2;
      const y = event.clientY || rect.top + rect.height / 2;
      burstMiniHearts(x, y);
    });
  }

  document.querySelectorAll(".message-vertical-card").forEach((card) => {
    card.addEventListener("dblclick", (event) => {
      burstMiniHearts(event.clientX, event.clientY);
    });
  });
}

/**
 * Mengatur navigasi 1/5–5/5 dan animasi typing halus untuk kartu pesan vertikal di Single Page
 */
function initVerticalMessages() {
  const nav = document.getElementById("messages-nav");
  const activeBadge = document.getElementById("messages-active-badge");
  const cards = Array.from(document.querySelectorAll(".message-vertical-card[id]"));
  if (!cards.length) return;

  const dotBtns = nav ? Array.from(nav.querySelectorAll(".quote-dot[data-target]")) : [];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  dotBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.getAttribute("data-target"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Efek typing halus pada kalimat pembuka setiap kartu pesan saat masuk layar
  if (!reducedMotion && "IntersectionObserver" in window) {
    cards.forEach((card) => {
      const firstPara = card.querySelector(".quote-text p, .quote-text");
      if (!firstPara) return;
      const fullText = firstPara.textContent.trim();
      if (!fullText || fullText.length > 140) return;
      firstPara.dataset.fullText = fullText;
    });

    const typeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const card = entry.target;
          typeObserver.unobserve(card);
          const firstPara = card.querySelector(".quote-text p, .quote-text");
          if (!firstPara || !firstPara.dataset.fullText || card.dataset.typed === "true") return;
          card.dataset.typed = "true";
          const text = firstPara.dataset.fullText;
          firstPara.textContent = "";
          let pos = 0;
          const step = () => {
            pos += 1;
            firstPara.textContent = text.slice(0, pos);
            if (pos < text.length) {
              window.setTimeout(step, 24);
            }
          };
          window.setTimeout(step, 120);
        });
      },
      { threshold: 0.2 }
    );

    cards.forEach((card) => typeObserver.observe(card));
  }

  if (!nav) return;

  let rafPending = false;
  let messagesInView = true;

  if ("IntersectionObserver" in window) {
    const msgSection = document.getElementById("romantic-messages");
    if (msgSection) {
      const msgObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            messagesInView = entry.isIntersecting;
          });
        },
        { rootMargin: "120px 0px" }
      );
      msgObserver.observe(msgSection);
    }
  }

  function syncActiveMessage() {
    rafPending = false;
    if (!messagesInView) return;
    const probeY = window.innerHeight * 0.35;
    let activeIndex = 0;
    let bestDist = Infinity;

    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const dist = Math.abs(rect.top - probeY);
      if (dist < bestDist) {
        bestDist = dist;
        activeIndex = index;
      }
    });

    const activeCard = cards[activeIndex];
    if (activeBadge && activeCard) {
      activeBadge.textContent = activeCard.getAttribute("data-msg-step") || `${activeIndex + 1} / ${cards.length}`;
    }
    dotBtns.forEach((btn, index) => {
      btn.classList.toggle("is-active", index === activeIndex);
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(syncActiveMessage);
    },
    { passive: true }
  );
  syncActiveMessage();
}

/**
 * Memunculkan efek ripple cahaya dan percikan hati kecil saat klik/sentuh
 */
function spawnClickEffect(container, x, y) {
  const ripple = document.createElement("span");
  ripple.className = "click-ripple";
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  container.appendChild(ripple);
  window.setTimeout(() => ripple.remove(), 750);

  const offsets = [
    [-26, -34],
    [0, -44],
    [28, -32],
    [-18, -14],
    [22, -16]
  ];

  offsets.forEach(([tx, ty], index) => {
    const spark = document.createElement("span");
    spark.className = "click-spark";
    spark.textContent = index % 2 === 0 ? "♥" : "✦";
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    spark.style.setProperty("--tx", `${tx}px`);
    spark.style.setProperty("--ty", `${ty}px`);
    container.appendChild(spark);
    window.setTimeout(() => spark.remove(), 900);
  });
}
