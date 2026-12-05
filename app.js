(function () {
  "use strict";

  const cfg = window.INVITATION_CONFIG;
  if (!cfg) return;

  const $ = (id) => document.getElementById(id);

  /* -----------------------------
   * 1. Populate Content from Config
   * ----------------------------- */
  function populateContent() {
    document.title = cfg.meta.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", cfg.meta.description);

    // Cover
    $("coverIntro").textContent = cfg.cover.introLine;
    $("coverCoupleNames").textContent = cfg.cover.coupleNames;
    $("coverClickPrompt").textContent = cfg.cover.clickPrompt;
    $("coverMonogram").textContent = cfg.cover.monogram;
    $("curtainMonogram").textContent = cfg.cover.monogram;
    if ($("cover3dNames")) $("cover3dNames").textContent = cfg.cover.coupleNames;
    if ($("cover3dDate")) $("cover3dDate").textContent = cfg.hero.dateDisplay;

    // Hero
    const firstEl = $("heroFirstName");
    const secondEl = $("heroSecondName");
    firstEl.textContent = cfg.hero.firstName;
    secondEl.textContent = cfg.hero.secondName;
    firstEl.classList.toggle("hero-name-line--long", cfg.hero.firstName.length > 12);
    secondEl.classList.toggle("hero-name-line--long", cfg.hero.secondName.length > 12);
    $("heroAmpersand").textContent = cfg.hero.ampersand;
    $("heroDateDisplay").textContent = cfg.hero.dateDisplay;

    // Welcome
    $("welcomeHeading").textContent = cfg.welcome.heading;
    const welcomeParasEl = $("welcomeParagraphs");
    welcomeParasEl.innerHTML = "";
    cfg.welcome.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      welcomeParasEl.appendChild(p);
    });
    $("welcomeJoinUs").textContent = cfg.welcome.joinUsScript;
    $("welcomeDateText").textContent = cfg.welcome.dateText;
    $("welcomeEventLabel").textContent = cfg.welcome.eventLabel;
    $("welcomeStartsAt").textContent = cfg.welcome.startsAtLabel;
    $("welcomeTimeText").textContent = cfg.welcome.timeText;

    // Portraits
    $("primaryPortraitImg").src = cfg.portraits.primaryImage;
    $("primaryPortraitImg").alt = cfg.portraits.primaryAlt;
    $("closingPortraitImg").src = cfg.portraits.closingImage;
    $("closingPortraitImg").alt = cfg.portraits.closingAlt;

    // Countdown
    $("countdownHeading").textContent = cfg.countdown.heading;
    $("cdDaysLabel").textContent = cfg.countdown.labels.days;
    $("cdHoursLabel").textContent = cfg.countdown.labels.hours;
    $("cdMinutesLabel").textContent = cfg.countdown.labels.minutes;
    $("cdSecondsLabel").textContent = cfg.countdown.labels.seconds;

    // Venue
    $("venueHeading").textContent = cfg.venue.heading;
    $("venueName").textContent = cfg.venue.name;
    $("venueAddress").textContent = cfg.venue.address;
    $("venuePhotoImg").src = cfg.venue.image;
    $("venuePhotoImg").alt = cfg.venue.imageAlt;
    $("venueMapBtnText").textContent = cfg.venue.mapButtonLabel;
    $("venueMapBtn").href = cfg.venue.mapUrl;

    // Details
    $("detailsHeading").textContent = cfg.details.heading;

    if (cfg.details.stay && cfg.details.stay.enabled) {
      $("stayTitle").textContent = cfg.details.stay.title;
      $("stayDescription").textContent = cfg.details.stay.description;
      $("stayBtnText").textContent = cfg.details.stay.buttonLabel;
      const stayBtn = $("stayBtn");
      if (cfg.details.stay.isCalendarDownload && cfg.details.stay.calendarEvent) {
        stayBtn.removeAttribute("target");
        stayBtn.removeAttribute("rel");
        stayBtn.href = "#add-to-calendar";
        stayBtn.addEventListener("click", (e) => {
          e.preventDefault();
          downloadCalendarInvite(cfg.details.stay.calendarEvent);
        });
      } else {
        stayBtn.href = cfg.details.stay.bookingUrl;
        stayBtn.target = "_blank";
        stayBtn.rel = "noopener noreferrer";
      }
    } else {
      $("stayBlock").classList.add("is-hidden");
    }

    if (cfg.details.faq && cfg.details.faq.enabled) {
      $("faqTitle").textContent = cfg.details.faq.title;
      const faqList = $("faqList");
      faqList.innerHTML = "";
      cfg.details.faq.items.forEach((item) => {
        const wrap = document.createElement("div");
        wrap.className = "faq-item";
        const q = document.createElement("p");
        q.className = "faq-question";
        q.textContent = item.question;
        const a = document.createElement("p");
        a.className = "faq-answer";
        a.textContent = item.answer;
        wrap.append(q, a);
        faqList.appendChild(wrap);
      });
    } else {
      $("faqBlock").classList.add("is-hidden");
    }

    if (cfg.details.gifts && cfg.details.gifts.enabled) {
      $("giftsOverline").textContent = cfg.details.gifts.overline;
      $("giftsScript").textContent = cfg.details.gifts.scriptWord;
      const gp = $("giftsParagraphs");
      gp.innerHTML = "";
      cfg.details.gifts.paragraphs.forEach((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        gp.appendChild(p);
      });
      if (cfg.details.gifts.registryUrl && cfg.details.gifts.buttonLabel) {
        $("giftsBtnText").textContent = cfg.details.gifts.buttonLabel;
        $("giftsBtn").href = cfg.details.gifts.registryUrl;
        $("giftsBtn").classList.remove("is-hidden");
      }
    } else {
      $("giftsBlock").classList.add("is-hidden");
    }

    // Dress Code
    $("dressHeading").textContent = cfg.dressCode.heading;
    $("dressTagline").textContent = cfg.dressCode.tagline;
    const swatchRow = $("dressSwatches");
    swatchRow.innerHTML = "";
    cfg.dressCode.swatches.forEach((swatch, idx) => {
      const ring = document.createElement("div");
      ring.className = "swatch-ring";
      ring.style.transitionDelay = `${idx * 0.14}s`;
      ring.title = swatch.name;
      const fill = document.createElement("span");
      fill.className = "swatch-fill";
      fill.style.backgroundColor = swatch.hex;
      ring.appendChild(fill);
      swatchRow.appendChild(ring);
    });

    const dressInst = $("dressInstructions");
    dressInst.innerHTML = "";
    cfg.dressCode.instructions.forEach((line) => {
      const p = document.createElement("p");
      p.textContent = line;
      dressInst.appendChild(p);
    });

    // RSVP Card & Modal
    $("rsvpMedallion").textContent = cfg.rsvp.medallionLabel;
    $("rsvpCardHeading").textContent = cfg.rsvp.cardHeading;
    $("rsvpCardDesc").textContent = cfg.rsvp.cardDescription;
    $("rsvpCardPrompt").textContent = cfg.rsvp.cardPrompt;
    $("rsvpModalTitle").textContent = cfg.rsvp.modalTitle;
    $("rsvpDeadline").textContent = cfg.rsvp.deadlineText;
    $("rsvpSubmitBtn").textContent = cfg.rsvp.submitLabel;
    $("rsvpSuccessMsg").textContent = cfg.rsvp.successMessage;

    const fields = cfg.rsvp.fields;
    $("labelName").textContent = fields.nameLabel;
    $("rsvpName").placeholder = fields.namePlaceholder;
    if ($("labelPhone")) $("labelPhone").textContent = fields.phoneLabel;
    if ($("rsvpPhone")) $("rsvpPhone").placeholder = fields.phonePlaceholder;
    $("labelAttending").textContent = fields.attendingLabel;
    renderRadios("attendingRadios", "attending", fields.attendingOptions, true);

    $("labelGuests").textContent = fields.guestsLabel;
    $("rsvpGuests").placeholder = fields.guestsPlaceholder;

    if (fields.hotelEnabled) {
      $("labelHotel").textContent = fields.hotelLabel;
      renderRadios("hotelRadios", "hotel", fields.hotelOptions, false);
    } else {
      $("hotelFieldset").classList.add("is-hidden");
    }

    if (fields.notesEnabled) {
      $("notesGroup").classList.remove("is-hidden");
      $("labelNotes").textContent = fields.notesLabel;
      $("rsvpNotes").placeholder = fields.notesPlaceholder;
    }

    // Grand Finale (Section 8)
    if (cfg.finale) {
      $("finaleHeading").textContent = cfg.finale.heading;
      $("finaleMessage").textContent = cfg.finale.message;
      $("finaleMonogram").textContent = cfg.finale.monogram;
      $("finaleLockup").textContent = cfg.finale.lockup;
      $("shareInviteLabel").textContent = cfg.finale.shareLabel;
      $("backToTopLabel").textContent = cfg.finale.topLabel;
    }
  }

  function downloadCalendarInvite(ev) {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Velvet Promise//Wedding Invitation//EN",
      "BEGIN:VEVENT",
      `UID:reception-subash-manjula-20270209@velvetpromise`,
      `DTSTAMP:20261205T180000Z`,
      `DTSTART:${ev.startUtc}`,
      `DTEND:${ev.endUtc}`,
      `SUMMARY:${ev.title}`,
      `LOCATION:${ev.location}`,
      `DESCRIPTION:${ev.description}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "subash-manjula-reception.ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function renderRadios(containerId, name, options, required) {
    const container = $(containerId);
    container.innerHTML = "";
    options.forEach((opt, i) => {
      const label = document.createElement("label");
      label.className = "radio-option";
      const input = document.createElement("input");
      input.type = "radio";
      input.name = name;
      input.value = opt;
      if (required && i === 0) input.required = true;
      const span = document.createElement("span");
      span.textContent = opt;
      label.append(input, span);
      container.appendChild(label);
    });
  }

  /* -----------------------------
   * 2. Audio Controller (MP3 or Soft Synth Fallback)
   * ----------------------------- */
  const audioEl = $("weiAudioEl");
  const audioBtn = $("weiAudioBtn");
  const iconPlay = $("audioIconPlay");
  const iconPause = $("audioIconPause");
  let isPlaying = false;
  let synthTimer = null;
  let audioCtx = null;

  function updateAudioUi(playing) {
    isPlaying = playing;
    audioBtn.setAttribute("aria-pressed", String(playing));
    iconPlay.classList.toggle("is-hidden", playing);
    iconPause.classList.toggle("is-hidden", !playing);
  }

  function startGentleSynth() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();

    // Warm master low-pass & soft delay reverb for violin + piano blend
    const masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.72;

    const delay = audioCtx.createDelay();
    delay.delayTime.value = 0.28;
    const delayFeedback = audioCtx.createGain();
    delayFeedback.gain.value = 0.24;
    const delayFilter = audioCtx.createBiquadFilter();
    delayFilter.type = "lowpass";
    delayFilter.frequency.value = 1400;

    delay.connect(delayFilter);
    delayFilter.connect(delayFeedback);
    delayFeedback.connect(delay);
    delayFilter.connect(masterGain);
    masterGain.connect(audioCtx.destination);

    const NOTE = {
      C3: 130.81, D3: 146.83, E3: 164.81, G3: 196.00, A3: 220.00, B3: 246.94,
      C4: 261.63, D4: 293.66, E4: 329.63, Fs4: 369.99, G4: 392.00, A4: 440.00, B4: 493.88,
      C5: 523.25, D5: 587.33
    };

    const EIGHTH = 0.31; // 6/8 romantic slow tempo (~64 dotted-quarter BPM)

    // "Perfect" in G major (6/8): each entry = [6-eighth piano arpeggio, melody notes as [offsetEighths, freq, durEighths]]
    const bars = [
      // Verse: "I found a love for me..."
      {
        arp: [NOTE.G3, NOTE.B3, NOTE.D4, NOTE.G4, NOTE.D4, NOTE.B3],
        mel: [[0, NOTE.D4, 1], [1, NOTE.E4, 1], [2, NOTE.G4, 2], [4, NOTE.A4, 1], [5, NOTE.G4, 2.5]]
      },
      {
        arp: [NOTE.E3, NOTE.B3, NOTE.E4, NOTE.G4, NOTE.E4, NOTE.B3],
        mel: [[2, NOTE.D4, 1], [3, NOTE.E4, 1], [4, NOTE.G4, 1.5], [5.5, NOTE.E4, 1]]
      },
      {
        arp: [NOTE.C3, NOTE.G3, NOTE.C4, NOTE.E4, NOTE.C4, NOTE.G3],
        mel: [[0, NOTE.D4, 1.5], [1.5, NOTE.E4, 1], [2.5, NOTE.G4, 1.5], [4, NOTE.A4, 1], [5, NOTE.G4, 2]]
      },
      {
        arp: [NOTE.D3, NOTE.A3, NOTE.D4, NOTE.Fs4, NOTE.D4, NOTE.A3],
        mel: [[1, NOTE.E4, 1], [2, NOTE.D4, 1], [3, NOTE.E4, 1], [4, NOTE.G4, 1], [5, NOTE.Fs4, 2]]
      },
      // Verse 2: "Well I found a girl, beautiful and sweet..."
      {
        arp: [NOTE.G3, NOTE.B3, NOTE.D4, NOTE.G4, NOTE.D4, NOTE.B3],
        mel: [[0, NOTE.D4, 1], [1, NOTE.E4, 1], [2, NOTE.G4, 2], [4, NOTE.A4, 1], [5, NOTE.G4, 2.5]]
      },
      {
        arp: [NOTE.E3, NOTE.B3, NOTE.E4, NOTE.G4, NOTE.E4, NOTE.B3],
        mel: [[2, NOTE.E4, 1], [3, NOTE.G4, 1], [4, NOTE.A4, 1.5], [5.5, NOTE.G4, 1]]
      },
      {
        arp: [NOTE.C3, NOTE.G3, NOTE.C4, NOTE.E4, NOTE.C4, NOTE.G3],
        mel: [[0, NOTE.E4, 1.5], [2, NOTE.D4, 1], [3, NOTE.E4, 1], [4, NOTE.G4, 1], [5, NOTE.G4, 1]]
      },
      {
        arp: [NOTE.D3, NOTE.A3, NOTE.D4, NOTE.Fs4, NOTE.D4, NOTE.A3],
        mel: [[0, NOTE.A4, 1.5], [2, NOTE.G4, 1], [3, NOTE.Fs4, 1.5], [4.5, NOTE.D4, 1.5]]
      },
      // Chorus: "Baby, I'm dancing in the dark, with you between my arms..."
      {
        arp: [NOTE.E3, NOTE.B3, NOTE.E4, NOTE.G4, NOTE.E4, NOTE.B3],
        mel: [[0, NOTE.B4, 1.5], [1.5, NOTE.A4, 1], [2.5, NOTE.G4, 1.5], [4, NOTE.A4, 1], [5, NOTE.G4, 1.5]]
      },
      {
        arp: [NOTE.C3, NOTE.G3, NOTE.C4, NOTE.E4, NOTE.C4, NOTE.G3],
        mel: [[0.5, NOTE.E4, 1], [1.5, NOTE.D4, 1], [2.5, NOTE.E4, 1.5], [4, NOTE.G4, 1], [5, NOTE.A4, 1.5]]
      },
      {
        arp: [NOTE.G3, NOTE.B3, NOTE.D4, NOTE.G4, NOTE.D4, NOTE.B3],
        mel: [[0.5, NOTE.G4, 1.5], [2, NOTE.A4, 1], [3, NOTE.B4, 1.5], [4.5, NOTE.A4, 1], [5.5, NOTE.G4, 1.5]]
      },
      {
        arp: [NOTE.D3, NOTE.A3, NOTE.D4, NOTE.Fs4, NOTE.D4, NOTE.A3],
        mel: [[1, NOTE.A4, 1.5], [2.5, NOTE.B4, 1], [3.5, NOTE.A4, 1], [4.5, NOTE.G4, 1], [5.5, NOTE.Fs4, 1.5]]
      },
      // Chorus resolve: "I have faith in what I see..."
      {
        arp: [NOTE.E3, NOTE.B3, NOTE.E4, NOTE.G4, NOTE.E4, NOTE.B3],
        mel: [[0, NOTE.B4, 1.5], [1.5, NOTE.A4, 1], [2.5, NOTE.G4, 1.5], [4, NOTE.E4, 1], [5, NOTE.D4, 1.5]]
      },
      {
        arp: [NOTE.C3, NOTE.G3, NOTE.C4, NOTE.E4, NOTE.C4, NOTE.G3],
        mel: [[0.5, NOTE.D4, 1], [1.5, NOTE.E4, 1], [2.5, NOTE.G4, 1.5], [4, NOTE.A4, 1], [5, NOTE.B4, 1]]
      },
      {
        arp: [NOTE.G3, NOTE.B3, NOTE.D4, NOTE.G4, NOTE.D4, NOTE.B3],
        mel: [[0, NOTE.A4, 1.5], [1.5, NOTE.G4, 2.5], [4, NOTE.E4, 1], [5, NOTE.D4, 1]]
      },
      {
        arp: [NOTE.D3, NOTE.A3, NOTE.D4, NOTE.Fs4, NOTE.D4, NOTE.A3],
        mel: [[0, NOTE.Fs4, 1.5], [2, NOTE.G4, 4]]
      }
    ];

    let barIndex = 0;

    function playPianoNote(freq, startTime, durSec) {
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      const lpf = audioCtx.createBiquadFilter();
      osc.type = "triangle";
      osc.frequency.value = freq;
      lpf.type = "lowpass";
      lpf.frequency.value = 920;

      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(0.036, startTime + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + durSec);

      osc.connect(lpf);
      lpf.connect(g);
      g.connect(masterGain);
      g.connect(delay);
      osc.start(startTime);
      osc.stop(startTime + durSec + 0.05);
    }

    function playViolinNote(freq, startTime, durSec) {
      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const vib = audioCtx.createOscillator();
      const vibGain = audioCtx.createGain();
      const lpf = audioCtx.createBiquadFilter();
      const g = audioCtx.createGain();

      osc1.type = "sawtooth";
      osc2.type = "triangle";
      osc1.frequency.value = freq;
      osc2.frequency.value = freq;

      // Subtle expressive violin vibrato
      vib.frequency.value = 5.2;
      vibGain.gain.value = 3.2;
      vib.connect(vibGain);
      vibGain.connect(osc1.frequency);
      vibGain.connect(osc2.frequency);

      lpf.type = "lowpass";
      lpf.frequency.setValueAtTime(1450, startTime);
      lpf.frequency.linearRampToValueAtTime(1950, startTime + durSec * 0.4);
      lpf.frequency.linearRampToValueAtTime(1250, startTime + durSec);

      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(0.038, startTime + Math.min(0.09, durSec * 0.3));
      g.gain.setValueAtTime(0.034, startTime + durSec * 0.72);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + durSec + 0.08);

      osc1.connect(lpf);
      osc2.connect(lpf);
      lpf.connect(g);
      g.connect(masterGain);
      g.connect(delay);

      vib.start(startTime);
      osc1.start(startTime);
      osc2.start(startTime);
      vib.stop(startTime + durSec + 0.12);
      osc1.stop(startTime + durSec + 0.12);
      osc2.stop(startTime + durSec + 0.12);
    }

    const playBar = () => {
      if (!isPlaying || !audioCtx) return;
      const bar = bars[barIndex % bars.length];
      const base = audioCtx.currentTime + 0.04;

      bar.arp.forEach((freq, idx) => {
        playPianoNote(freq, base + idx * EIGHTH, EIGHTH * 2.8);
      });

      bar.mel.forEach(([offset, freq, dur]) => {
        playViolinNote(freq, base + offset * EIGHTH, dur * EIGHTH);
      });

      barIndex += 1;
    };

    playBar();
    synthTimer = window.setInterval(playBar, Math.round(EIGHTH * 6 * 1000));
  }

  function stopGentleSynth() {
    if (synthTimer) {
      clearInterval(synthTimer);
      synthTimer = null;
    }
  }

  function startMusic() {
    if (!cfg.music.enabled) return;
    if (cfg.music.src) {
      if (audioEl.getAttribute("src") !== cfg.music.src) {
        audioEl.setAttribute("src", cfg.music.src);
      }
      audioEl
        .play()
        .then(() => updateAudioUi(true))
        .catch(() => {
          updateAudioUi(true);
          startGentleSynth();
        });
    } else {
      updateAudioUi(true);
      startGentleSynth();
    }
  }

  function toggleMusic() {
    if (!cfg.music.enabled) return;
    if (isPlaying) {
      if (cfg.music.src) audioEl.pause();
      stopGentleSynth();
      updateAudioUi(false);
    } else {
      startMusic();
    }
  }

  audioBtn.addEventListener("click", toggleMusic);

  /* -----------------------------
   * 3. Cover Envelope Opening Flow
   * ----------------------------- */
  const overlay = $("weiOverlay");
  const curtain = $("weiRevealCurtain");
  let opened = false;

  document.body.classList.add("is-locked");

  function openInvitation() {
    if (opened) return;
    opened = true;

    overlay.classList.add("is-opening");

    if (cfg.music.enabled) {
      startMusic();
      audioBtn.classList.remove("is-hidden");
    }

    window.setTimeout(() => {
      curtain.classList.add("is-active");
      overlay.classList.add("is-fading");
    }, 1150);

    window.setTimeout(() => {
      curtain.classList.add("is-opening");
      document.body.classList.remove("is-locked");
    }, 1450);

    window.setTimeout(() => {
      curtain.classList.remove("is-active");
    }, 2850);
  }

  overlay.addEventListener("click", openInvitation);
  overlay.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openInvitation();
    }
  });

  /* -----------------------------
   * 4. Live Countdown Timer
   * ----------------------------- */
  const prevValues = { days: null, hours: null, minutes: null, seconds: null };

  function pad(num) {
    return String(Math.max(0, num)).padStart(2, "0");
  }

  function setUnitValue(elId, key, val) {
    const formatted = pad(val);
    const el = $(elId);
    if (prevValues[key] !== formatted) {
      el.textContent = formatted;
      el.classList.remove("is-ticking");
      void el.offsetWidth;
      el.classList.add("is-ticking");
      prevValues[key] = formatted;
    }
  }

  function updateCountdown() {
    const targetMs = new Date(cfg.countdown.targetIso).getTime();
    const nowMs = Date.now();
    const diff = Math.max(0, targetMs - nowMs);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    setUnitValue("cdDays", "days", days);
    setUnitValue("cdHours", "hours", hours);
    setUnitValue("cdMinutes", "minutes", minutes);
    setUnitValue("cdSeconds", "seconds", seconds);
  }

  /* -----------------------------
   * 5. Scroll Reveal Observers
   * ----------------------------- */
  function setupObservers() {
    const revealEls = document.querySelectorAll(".reveal-up, .swatch-ring, .reveal-rsvp");
    const countdownSection = document.querySelector(".section-countdown");
    const countdownGrid = $("countdownContainer");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target === countdownSection) {
            if (countdownGrid) countdownGrid.classList.add("is-revealed");
          } else {
            entry.target.classList.add("is-visible");
          }
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2 }
    );

    revealEls.forEach((el) => observer.observe(el));
    if (countdownSection) observer.observe(countdownSection);

    // Subtle 3D hero scroll parallax
    const heroStage = document.querySelector(".hero-stage");
    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (ticking || !heroStage) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          const y = Math.min(window.scrollY, 800);
          heroStage.style.setProperty("--hero-parallax", `${(y * 0.08).toFixed(1)}px`);
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  /* -----------------------------
   * 6. RSVP Modal & Submission
   * ----------------------------- */
  const rsvpTrigger = $("rsvpTrigger");
  const modalBackdrop = $("rsvpModalBackdrop");
  const closeBtn = $("rsvpCloseBtn");
  const doneBtn = $("rsvpDoneBtn");
  const rsvpForm = $("rsvpForm");
  const rsvpError = $("rsvpError");
  const rsvpSuccessBox = $("rsvpSuccessBox");

  function openModal() {
    rsvpError.classList.add("is-hidden");
    rsvpForm.classList.remove("is-hidden");
    rsvpSuccessBox.classList.add("is-hidden");
    modalBackdrop.classList.remove("is-hidden");
    modalBackdrop.setAttribute("aria-hidden", "false");
    $("rsvpName").focus();
  }

  function closeModal() {
    if (document.activeElement && modalBackdrop.contains(document.activeElement)) {
      document.activeElement.blur();
    }
    rsvpTrigger.focus();
    modalBackdrop.classList.add("is-hidden");
    modalBackdrop.setAttribute("aria-hidden", "true");
  }

  rsvpTrigger.addEventListener("click", openModal);
  rsvpTrigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openModal();
    }
  });
  closeBtn.addEventListener("click", closeModal);
  doneBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalBackdrop.classList.contains("is-hidden")) {
      closeModal();
    }
  });

  rsvpForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    rsvpError.classList.add("is-hidden");

    const name = $("rsvpName").value.trim();
    const phone = $("rsvpPhone") ? $("rsvpPhone").value.trim() : "";
    const attendingInput = rsvpForm.querySelector('input[name="attending"]:checked');
    const guests = $("rsvpGuests").value.trim();
    const hotelInput = rsvpForm.querySelector('input[name="hotel"]:checked');
    const notes = $("rsvpNotes").value.trim();

    if (!name || !phone || !attendingInput || !guests) {
      rsvpError.textContent = "Please complete your name, mobile number, attendance choice, and guest count.";
      rsvpError.classList.remove("is-hidden");
      return;
    }

    const cleanDigits = phone.replace(/[^\d+]/g, "");
    if (cleanDigits.replace(/\D/g, "").length < 7) {
      rsvpError.textContent = "Please enter a valid mobile number.";
      rsvpError.classList.remove("is-hidden");
      return;
    }

    const payload = {
      name,
      phone,
      attending: attendingInput.value,
      guests: Number(guests),
      hotelStay: hotelInput ? hotelInput.value : "N/A",
      notes,
      submittedAt: new Date().toISOString()
    };

    try {
      const existing = JSON.parse(localStorage.getItem("velvet_promise_rsvps") || "[]");
      existing.push(payload);
      localStorage.setItem("velvet_promise_rsvps", JSON.stringify(existing));
    } catch (_) {
      // Ignore storage quota errors
    }

    if (cfg.rsvp.webhookUrl) {
      try {
        await fetch(cfg.rsvp.webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        });
      } catch (err) {
        rsvpError.textContent = "Could not send online right now, please try again.";
        rsvpError.classList.remove("is-hidden");
        return;
      }
    }

    const rsvpMessageText =
      `RSVP for ${cfg.cover.coupleNames} Reception\n` +
      `Name: ${payload.name}\n` +
      `Guest Mobile: ${payload.phone}\n` +
      `Attending: ${payload.attending}\n` +
      `Guests: ${payload.guests}` +
      `${cfg.rsvp.fields.hotelEnabled ? `\nHotel Stay: ${payload.hotelStay}` : ""}` +
      `${payload.notes ? `\nBlessings/Message: ${payload.notes}` : ""}`;
    const encodedMsg = encodeURIComponent(rsvpMessageText);

    const deliveryBox = $("rsvpDeliveryActions");
    if (deliveryBox) {
      deliveryBox.innerHTML = "";
      const recipients = Array.isArray(cfg.rsvp.recipients) && cfg.rsvp.recipients.length
        ? cfg.rsvp.recipients
        : cfg.rsvp.whatsappNumber
          ? [{ label: "Send via WhatsApp", number: cfg.rsvp.whatsappNumber, smsNumber: `+${String(cfg.rsvp.whatsappNumber).replace(/\D/g, "")}` }]
          : [];

      recipients.forEach((rec) => {
        const waNum = String(rec.number).replace(/\D/g, "");
        if (!waNum) return;
        const a = document.createElement("a");
        a.className = "rsvp-delivery-link";
        a.href = `https://wa.me/${waNum}?text=${encodedMsg}`;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = rec.label;
        deliveryBox.appendChild(a);
      });

      if (recipients.length && recipients[0].smsNumber) {
        const smsA = document.createElement("a");
        smsA.className = "rsvp-delivery-link";
        smsA.href = `sms:${recipients[0].smsNumber}?body=${encodedMsg}`;
        smsA.textContent = "Send via SMS";
        deliveryBox.appendChild(smsA);
      }
    }

    if (cfg.rsvp.whatsappNumber) {
      const targetPhone = String(cfg.rsvp.whatsappNumber).replace(/\D/g, "");
      window.open(`https://wa.me/${targetPhone}?text=${encodedMsg}`, "_blank", "noopener");
    }

    rsvpForm.classList.add("is-hidden");
    $("rsvpSuccessMsg").textContent = `${cfg.rsvp.successMessage} (${payload.name} • ${payload.phone} — ${payload.attending}, Guests: ${payload.guests})`;
    rsvpSuccessBox.classList.remove("is-hidden");
    rsvpForm.reset();
  });

  /* -----------------------------
   * 7. Grand Finale Actions
   * ----------------------------- */
  const shareBtn = $("shareInviteBtn");
  const backTopBtn = $("backToTopBtn");
  const shareToast = $("shareToast");
  let toastTimer = null;

  function showShareToast(msg) {
    if (!shareToast) return;
    shareToast.textContent = msg;
    shareToast.classList.remove("is-hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => shareToast.classList.add("is-hidden"), 2800);
  }

  if (shareBtn) {
    shareBtn.addEventListener("click", async () => {
      const shareData = {
        title: cfg.meta.pageTitle,
        text: `${cfg.cover.introLine} ${cfg.cover.coupleNames} — ${cfg.hero.dateDisplay}`,
        url: window.location.href
      };
      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (_) {
          // Fallback to clipboard copy
        }
      }
      try {
        await navigator.clipboard.writeText(window.location.href);
        showShareToast((cfg.finale && cfg.finale.copiedToast) || "Invitation link copied!");
      } catch (_) {
        showShareToast(window.location.href);
      }
    });
  }

  if (backTopBtn) {
    backTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* -----------------------------
   * 8. Initialize
   * ----------------------------- */
  populateContent();
  updateCountdown();
  window.setInterval(updateCountdown, 1000);
  setupObservers();
})();
