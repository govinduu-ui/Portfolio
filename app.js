/* ==========================================================================
   The Portfolio Depot — Shipping Container Claw Controller
   ========================================================================== */

(() => {
  "use strict";

  const CONTAINERS = [
    {
      id: "portfolio",
      ariaLabel: "Open Portfolio introduction container",
      color: "#e5322d",
      dark: "#a91f1b",
      ink: "#ff7a75",
      lines: ["PORT", "FOLIO"],
      tag: "GOVINDA",
      desktop: { x: 0.48, y: 0.66, rx: -14, ry: -24, rz: 6 },
      phone: { x: 0.50, y: 0.64, rx: -14, ry: -20, rz: 4 },
      kicker: "01 / HELLO",
      headingHTML: 'Hi, I\'m <em>Govinda Das</em>.',
      bodyHTML:
        '<p class="interior__body">B.Tech CS (Cybersecurity &amp; Digital Forensics) student and vibe coder building secure, playful web experiences. Every container in the pile holds a piece of my work.</p>',
    },
    {
      id: "work",
      ariaLabel: "Open Selected Work container",
      color: "#f26a1f",
      dark: "#b84a10",
      ink: "#ff9d5c",
      lines: ["THE", "WORK"],
      tag: "02",
      desktop: { x: 0.13, y: 0.86, rx: -16, ry: 28, rz: 16 },
      phone: { x: 0.17, y: 0.91, rx: -16, ry: 24, rz: 12 },
      kicker: "02 / SELECTED WORK",
      headingHTML: 'The <em>work</em>.',
      bodyHTML: `
        <ul class="interior__list">
          <li><strong>SecureScan</strong> <span>· full-stack cybersecurity observability platform</span></li>
          <li><strong>RENTaLUXE</strong> <span>· MERN luxury rental web platform</span></li>
          <li><strong>MYSHIP App Website</strong> <span>· responsive product landing experience</span></li>
        </ul>`,
    },
    {
      id: "about",
      ariaLabel: "Open About Me container",
      color: "#1d55d8",
      dark: "#123a9c",
      ink: "#7aa8ff",
      lines: ["ABOUT", "ME"],
      tag: "03",
      desktop: { x: 0.36, y: 0.90, rx: -12, ry: -20, rz: -10 },
      phone: { x: 0.50, y: 0.93, rx: -12, ry: -16, rz: -8 },
      kicker: "03 / ABOUT ME",
      headingHTML: 'A little <em>about</em> me.',
      bodyHTML:
        '<p class="interior__body">I design and build with AI as a creative partner alongside React, Node.js, Python and MongoDB. Focused on clean architecture, web security and intuitive UX at VIT Bhopal.</p>',
    },
    {
      id: "education",
      ariaLabel: "Open Education container",
      color: "#f6b919",
      dark: "#c08a0a",
      ink: "#ffd23f",
      lines: ["EDU", "CATION"],
      tag: "04",
      desktop: { x: 0.60, y: 0.88, rx: -14, ry: 24, rz: 12 },
      phone: { x: 0.84, y: 0.90, rx: -14, ry: 20, rz: 10 },
      kicker: "04 / EDUCATION",
      headingHTML: 'Where I <em>studied</em>.',
      bodyHTML: `
        <ul class="interior__list">
          <li><strong>B.Tech CS (Cybersecurity &amp; Forensics)</strong> <span>· VIT Bhopal · GPA 8.23/10</span></li>
          <li><strong>Class XII (PCM)</strong> <span>· Sree Sankara English Medium, 2022–24 · 7.8/10</span></li>
          <li><strong>Class X (High School)</strong> <span>· Sree Sankara English Medium, 2021–22 · 8.7/10</span></li>
        </ul>`,
    },
    {
      id: "toolkit",
      ariaLabel: "Open Toolkit container",
      color: "#97a1ad",
      dark: "#6c7682",
      ink: "#d1dbe6",
      lines: ["TOOL", "KIT"],
      tag: "05",
      desktop: { x: 0.86, y: 0.86, rx: -16, ry: -30, rz: -14 },
      phone: { x: 0.20, y: 0.77, rx: -16, ry: -24, rz: -10 },
      kicker: "05 / TOOLKIT",
      headingHTML: 'What\'s in the <em>box</em>.',
      bodyHTML: `
        <div class="interior__chips">
          <span class="interior__chip">React.js</span>
          <span class="interior__chip">Node.js</span>
          <span class="interior__chip">Express</span>
          <span class="interior__chip">Python</span>
          <span class="interior__chip">MongoDB</span>
          <span class="interior__chip">FastAPI</span>
        </div>`,
    },
    {
      id: "resume",
      ariaLabel: "Open Govinda Das Resume container",
      color: "#e5322d",
      dark: "#a91f1b",
      ink: "#ff7a75",
      lines: ["MY", "RESUME"],
      tag: "06",
      desktop: { x: 0.25, y: 0.68, rx: -14, ry: 30, rz: -12 },
      phone: { x: 0.52, y: 0.79, rx: -14, ry: 24, rz: -8 },
      kicker: "06 / GOVINDA DAS",
      headingHTML: 'My <em>resume</em>.',
      bodyHTML: `
        <p class="interior__body">View Govinda Das's latest resume covering education, cybersecurity &amp; MERN projects, and technical skills.</p>
        <a class="interior__cta" href="https://drive.google.com/file/d/1clVtrGkR9e89gsL6hYz-5hMmQ6wbb78Q/view?usp=sharing" target="_blank" rel="noopener noreferrer">View Resume <span aria-hidden="true">↗</span></a>`,
    },
    {
      id: "contact",
      ariaLabel: "Open Say Hello contact container",
      color: "#2546b8",
      dark: "#172f80",
      ink: "#7ea1ff",
      lines: ["SAY", "HELLO"],
      tag: "07",
      desktop: { x: 0.73, y: 0.68, rx: -14, ry: -26, rz: 16 },
      phone: { x: 0.82, y: 0.76, rx: -14, ry: -22, rz: 12 },
      kicker: "07 / SAY HELLO",
      headingHTML: 'Got an <em>idea</em>?',
      bodyHTML: `
        <p class="interior__body">Have a project in mind, a half-formed idea, or just want to say hi?</p>
        <div class="interior__actions">
          <a class="interior__cta" href="mailto:govindakku12@gmail.com">govindakku12@gmail.com <span aria-hidden="true">↗</span></a>
          <a class="interior__cta interior__cta--secondary" href="tel:+918111867720">+91 8111867720 <span aria-hidden="true">↗</span></a>
        </div>`,
    },
  ];

  // Sequence durations (ms) matching the spec
  const T = {
    closeDoors: 450,
    lowerBack: 850,
    travel: 750,
    drop: 560,
    grip: 240,
    lift: 950,
    openDoors: 750,
  };

  const PHONE_BP = 700;
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const stage = document.getElementById("depot");
  const pileEl = document.getElementById("pile");
  const craneEl = document.querySelector(".crane");
  const carriageEl = document.getElementById("craneCarriage");
  const rodEl = document.getElementById("craneRod");
  const headEl = document.getElementById("craneHead");
  const armLeftEl = document.getElementById("armLeft");
  const armRightEl = document.getElementById("armRight");
  const fingerLeftEl = document.getElementById("fingerLeft");
  const fingerRightEl = document.getElementById("fingerRight");
  const liveRegion = document.getElementById("liveRegion");
  const navLinks = Array.from(document.querySelectorAll("[data-nav-pick]"));

  const slots = [];
  let heldIndex = null;
  let isAnimating = false;
  let queuedIndex = null;
  let metrics = null;
  let activeTimer = null;

  function wait(ms) {
    if (reducedMotionQuery.matches || ms <= 0) {
      return new Promise((resolve) => requestAnimationFrame(resolve));
    }
    return new Promise((resolve) => {
      activeTimer = window.setTimeout(resolve, ms);
    });
  }

  function computeMetrics() {
    const rect = stage.getBoundingClientRect();
    const sw = rect.width;
    const sh = rect.height;
    const isPhone = window.innerWidth <= PHONE_BP;

    // Container base size in pile
    const baseW = isPhone
      ? Math.min(170, Math.max(118, sw * 0.38))
      : Math.min(310, Math.max(200, sw * 0.2));
    const baseH = isPhone ? baseW * 0.6 : baseW * 0.43;
    const baseD = isPhone ? baseW * 0.56 : baseW * 0.4;

    // Held container size at top centre, clamped so it stays comfortably in viewport
    const desiredScale = isPhone ? 2.4 : 1.95;
    const maxAllowedW = isPhone ? sw * 0.84 : Math.min(sw * 0.64, 620);
    const heldW = Math.min(baseW * desiredScale, maxAllowedW);
    const heldScale = heldW / baseW;
    const heldH = baseH * heldScale;
    const heldD = baseD * heldScale;

    const railTop = isPhone ? 10 : 18;
    const carriageTop = railTop - 9;
    const headBaseTop = 30; // top offset inside carriage when rod length is 0

    // Lift destination: top centre of the stage, well below the rail
    const liftX = sw * 0.5;
    const minLiftTop = railTop + (isPhone ? 46 : 62);
    const liftY = Math.max(minLiftTop + heldH * 0.5, sh * (isPhone ? 0.31 : 0.33));

    return {
      sw,
      sh,
      isPhone,
      baseW,
      baseH,
      baseD,
      heldW,
      heldH,
      heldD,
      liftX,
      liftY,
      carriageTop,
      headBaseTop,
    };
  }

  function getPilePose(item) {
    const pos = metrics.isPhone ? item.phone : item.desktop;
    return {
      x: pos.x * metrics.sw,
      y: pos.y * metrics.sh,
      rx: pos.rx,
      ry: pos.ry,
      rz: pos.rz,
    };
  }

  function setContainerBox(el, w, h, d, pose) {
    el.style.setProperty("--cw", `${w.toFixed(1)}px`);
    el.style.setProperty("--ch", `${h.toFixed(1)}px`);
    el.style.setProperty("--cd", `${d.toFixed(1)}px`);
    el.style.transform = `translate3d(${pose.x.toFixed(1)}px, ${pose.y.toFixed(1)}px, 0) rotateX(${pose.rx}deg) rotateY(${pose.ry}deg) rotateZ(${pose.rz}deg)`;
  }

  function setClawOpen(open) {
    craneEl.classList.toggle("is-open", open);
  }

  function setClawPosition(x, containerTopY, boxW, boxH, durationOverride) {
    const carriageOffset = x - metrics.sw * 0.5;
    const desiredHeadTop = Math.max(
      metrics.headBaseTop + 8,
      containerTopY - metrics.carriageTop - 22
    );
    const rodLen = Math.max(8, desiredHeadTop - metrics.headBaseTop);

    // Span between fingers is 1.06 × container width
    // Head width is 72px; each arm starts 10px inside head edge
    const armLen = Math.max(24, (boxW * 1.06 - 52) * 0.5);
    const fingerLen = Math.max(30, Math.min(76, boxH * 0.42));

    if (typeof durationOverride === "number") {
      const dur = reducedMotionQuery.matches ? "0s" : `${durationOverride}ms`;
      craneEl.style.setProperty("--crane-dur", dur);
    }

    carriageEl.style.transform = `translate3d(${carriageOffset.toFixed(1)}px, 0, 0)`;
    rodEl.style.height = `${rodLen.toFixed(1)}px`;
    headEl.style.top = `${desiredHeadTop.toFixed(1)}px`;
    armLeftEl.style.width = `${armLen.toFixed(1)}px`;
    armRightEl.style.width = `${armLen.toFixed(1)}px`;
    fingerLeftEl.style.height = `${fingerLen.toFixed(1)}px`;
    fingerRightEl.style.height = `${fingerLen.toFixed(1)}px`;
  }

  function updateNavHighlight(activeIdx) {
    navLinks.forEach((el) => {
      const target = Number(el.getAttribute("data-nav-pick"));
      if (target === activeIdx) {
        el.setAttribute("aria-current", "true");
      } else {
        el.removeAttribute("aria-current");
      }
    });
  }

  function setContainerInert(index, isInert) {
    const interior = slots[index].interior;
    if (isInert) {
      interior.setAttribute("inert", "");
    } else {
      interior.removeAttribute("inert");
    }
  }

  function buildContainers() {
    const frag = document.createDocumentFragment();

    CONTAINERS.forEach((item, index) => {
      const slot = document.createElement("div");
      slot.className = "container-slot";
      slot.dataset.index = String(index);
      slot.style.setProperty("--c-main", item.color);
      slot.style.setProperty("--c-dark", item.dark);
      slot.style.setProperty("--c-ink", item.ink);

      const labelHTML = `${item.lines[0]}<br>${item.lines[1]}`;

      slot.innerHTML = `
        <div class="container-hover">
          <div class="box3d">
            <div class="face face--back"></div>
            <div class="face face--top"></div>
            <div class="face face--bottom"></div>
            <div class="face face--left face--end"></div>
            <div class="face face--right face--end"></div>

            <div class="interior" inert>
              <div class="interior__content">
                <span class="interior__kicker">${item.kicker}</span>
                <h2 class="interior__title" tabindex="-1">${item.headingHTML}</h2>
                ${item.bodyHTML}
              </div>
            </div>

            <div class="doors">
              <div class="door door--left">
                <div class="door__side door__side--outer face--ribbed">
                  <span class="door__label">${labelHTML}</span>
                </div>
                <div class="door__side door__side--inner"></div>
              </div>
              <div class="door door--right">
                <div class="door__side door__side--outer face--ribbed">
                  <span class="door__label">${labelHTML}</span>
                  <span class="door__tag">${item.tag}</span>
                </div>
                <div class="door__side door__side--inner"></div>
              </div>
            </div>

            <button
              type="button"
              class="container-trigger"
              data-pick="${index}"
              aria-label="${item.ariaLabel}"
            ></button>
          </div>
        </div>
      `;

      const interior = slot.querySelector(".interior");
      const heading = slot.querySelector(".interior__title");
      const trigger = slot.querySelector(".container-trigger");

      trigger.addEventListener("click", () => requestPick(index));

      slots.push({ slot, interior, heading, trigger, item });
      frag.appendChild(slot);
    });

    pileEl.appendChild(frag);
  }

  function layoutAll() {
    metrics = computeMetrics();

    // Sort lower containers in front of higher ones
    slots.forEach(({ slot, item }, idx) => {
      const pose = getPilePose(item);
      const z = Math.round(pose.y);
      slot.style.zIndex = String(z);

      if (idx === heldIndex) {
        const heldPose = { x: metrics.liftX, y: metrics.liftY, rx: -7, ry: -11, rz: 0 };
        setContainerBox(slot, metrics.heldW, metrics.heldH, metrics.heldD, heldPose);
        setClawPosition(
          metrics.liftX,
          metrics.liftY - metrics.heldH * 0.5,
          metrics.heldW,
          metrics.heldH,
          0
        );
      } else {
        setContainerBox(slot, metrics.baseW, metrics.baseH, metrics.baseD, pose);
      }
    });

    if (heldIndex === null) {
      setClawPosition(metrics.sw * 0.5, metrics.sh * 0.24, metrics.baseW, metrics.baseH, 0);
    }
  }

  async function runPickSequence(targetIndex, moveFocus = true) {
    isAnimating = true;

    // Step 1: Return currently held container if any
    if (heldIndex !== null) {
      const prevIdx = heldIndex;
      const prev = slots[prevIdx];
      const prevPose = getPilePose(prev.item);

      setContainerInert(prevIdx, true);
      prev.slot.classList.remove("is-open");
      await wait(T.closeDoors);

      prev.slot.classList.remove("is-held");
      prev.slot.classList.add("is-returning");

      setContainerBox(prev.slot, metrics.baseW, metrics.baseH, metrics.baseD, prevPose);
      setClawPosition(
        prevPose.x,
        prevPose.y - metrics.baseH * 0.5,
        metrics.baseW,
        metrics.baseH,
        T.lowerBack
      );
      await wait(T.lowerBack);

      prev.slot.classList.remove("is-returning");
      prev.slot.style.zIndex = String(Math.round(prevPose.y));
      heldIndex = null;

      setClawOpen(true);
      await wait(T.grip);
    }

    // Check if a newer click superseded this target while returning
    if (queuedIndex !== null && queuedIndex !== targetIndex) {
      const next = queuedIndex;
      queuedIndex = null;
      return runPickSequence(next, moveFocus);
    }

    const target = slots[targetIndex];
    const targetPose = getPilePose(target.item);
    const hoverTopY = Math.max(metrics.sh * 0.26, targetPose.y - metrics.baseH * 1.15);

    // Step 2: Travel along the rail to above chosen container with fingers open
    setClawOpen(true);
    setClawPosition(targetPose.x, hoverTopY, metrics.baseW, metrics.baseH, T.travel);
    await wait(T.travel);

    // Step 3: Drop down onto the container
    setClawPosition(
      targetPose.x,
      targetPose.y - metrics.baseH * 0.5,
      metrics.baseW,
      metrics.baseH,
      T.drop
    );
    await wait(T.drop);

    // Step 4: Fingers close and grip it
    setClawOpen(false);
    await wait(T.grip);

    // Step 5: Lift to top centre, straighten gently, and grow real 3D dimensions
    heldIndex = targetIndex;
    target.slot.classList.add("is-lifting", "is-held");
    updateNavHighlight(targetIndex);

    const heldPose = { x: metrics.liftX, y: metrics.liftY, rx: -7, ry: -11, rz: 0 };
    setContainerBox(target.slot, metrics.heldW, metrics.heldH, metrics.heldD, heldPose);
    setClawPosition(
      metrics.liftX,
      metrics.liftY - metrics.heldH * 0.5,
      metrics.heldW,
      metrics.heldH,
      T.lift
    );
    await wait(T.lift);

    target.slot.classList.remove("is-lifting");

    // Step 6: Doors swing open (-122° / +122°) and interior content fades in
    setContainerInert(targetIndex, false);
    target.slot.classList.add("is-open");
    await wait(T.openDoors);

    // Step 7: Move keyboard focus to content heading and announce
    liveRegion.textContent = `${target.item.lines.join(" ")} container opened.`;
    if (moveFocus) {
      target.heading.focus({ preventScroll: true });
    }

    isAnimating = false;

    // Run queued latest pick if one arrived during sequence
    if (queuedIndex !== null) {
      const next = queuedIndex;
      queuedIndex = null;
      if (next !== heldIndex) {
        requestPick(next, true);
      }
    }
  }

  function requestPick(index, moveFocus = true) {
    if (index < 0 || index >= CONTAINERS.length) return;
    if (!isAnimating && index === heldIndex) {
      if (moveFocus) {
        slots[index].heading.focus({ preventScroll: true });
      }
      return;
    }
    if (isAnimating) {
      queuedIndex = index;
      return;
    }
    runPickSequence(index, moveFocus);
  }

  // Nav bindings
  navLinks.forEach((el) => {
    el.addEventListener("click", (ev) => {
      ev.preventDefault();
      const idx = Number(el.getAttribute("data-nav-pick"));
      requestPick(idx, true);
    });
  });

  // Escape brings back the PORTFOLIO container
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      if (heldIndex !== 0) {
        requestPick(0, true);
      }
    }
  });

  // Debounced resize handler
  let resizeRaf = null;
  window.addEventListener("resize", () => {
    if (resizeRaf) cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(() => {
      layoutAll();
      resizeRaf = null;
    });
  });

  // Initialise
  buildContainers();
  layoutAll();
  setClawOpen(true);

  // On page load, after 0.5s, claw picks up the red PORTFOLIO container
  if (reducedMotionQuery.matches) {
    runPickSequence(0, false);
  } else {
    window.setTimeout(() => {
      runPickSequence(0, false);
    }, 500);
  }
})();
