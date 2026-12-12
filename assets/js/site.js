/* SUNGWON LEE — portfolio interactions */
(() => {
  const S = window.SITE;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const isMobile = () => matchMedia("(max-width: 760px)").matches;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const isKr = (t) => /[가-힣]/.test(t);

  /* ---------- split text into letters ---------- */
  $$("[data-split]").forEach((el) => {
    const t = el.textContent;
    el.innerHTML = [...t].map((c, i) => { const d = (i * 0.035).toFixed(3); return `<span class="ch" style="--d:${d}s;transition-delay:${d}s">${c === " " ? "&nbsp;" : esc(c)}</span>`; }).join("");
  });

  /* ---------- loader ---------- */
  const tcText = (sec) => {
    const f = Math.floor((sec % 1) * 30), s = Math.floor(sec) % 60, m = Math.floor(sec / 60) % 60, h = Math.floor(sec / 3600);
    return [h, m, s, f].map((n) => String(n).padStart(2, "0")).join(":");
  };
  const finishLoad = () => {
    document.body.classList.add("loaded");
    document.body.classList.remove("is-loading");
    setTimeout(() => $(".loader")?.remove(), 1200);
  };
  if (reduce || sessionStorage.getItem("swl-seen")) {
    document.body.classList.add("skip-loader");
    requestAnimationFrame(() => requestAnimationFrame(finishLoad));
  } else {
    sessionStorage.setItem("swl-seen", "1");
    const t0 = performance.now(), tcEl = $(".loader__tc span");
    const tick = (now) => {
      const el = (now - t0) / 1000;
      tcEl.textContent = tcText(el * 1.4);
      if (el < 1.15) requestAnimationFrame(tick); else finishLoad();
    };
    requestAnimationFrame(tick);
    $(".loader").addEventListener("click", finishLoad, { once: true });
  }

  /* ---------- hero ---------- */
  const hv = $("#heroVideo");
  hv.src = innerWidth < 900 ? S.reel.mobile : S.reel.src;
  hv.play?.().catch(() => {});
  $("#heroLine").innerHTML = S.heroLine;
  $("#reelLen").textContent = S.reel.length;
  $("#playReel").addEventListener("click", () => openModal({ type: "video", src: S.reel.src, poster: S.reel.poster, cap: `SHOWREEL ${S.reel.length} — SUNGWON LEE` }));

  /* ---------- statement & capabilities ---------- */
  $("#statementKr").innerHTML = S.statement.kr;
  $("#statementEn").textContent = S.statement.en;
  $("#caps").innerHTML = S.capabilities.map((c) => `
    <div class="cap rv"><div class="cap__no">${c.no}</div><div class="cap__t">${esc(c.title)}</div>
    <div class="cap__kr">${esc(c.kr)}</div><p class="cap__d">${esc(c.text)}</p></div>`).join("");

  /* ---------- works ---------- */
  const P = S.projects;
  $("#workCount").textContent = `(${String(P.length).padStart(2, "0")})`;
  $("#rows").innerHTML = P.map((p, i) => `
    <li class="row" data-tags="${p.tags.join(" ")}">
      <a class="row__a" href="#/work/${p.id}" data-loop="${p.loop}" aria-label="${esc(p.title)} — ${esc(p.field)}">
        <span class="row__thumb"><img src="${p.poster}" alt="" loading="lazy"><video muted loop playsinline preload="none" data-src="${p.loop}"></video></span>
        <span class="row__n">${String(i + 1).padStart(2, "0")}</span>
        <span class="row__t">${esc(p.title)}<small>${esc(p.titleSub)}</small></span>
        <span class="row__f">${esc(p.field)}</span>
        <span class="row__role">${esc(p.roleShort)}</span>
        <span class="row__y">${esc(p.year)}</span>
      </a>
    </li>`).join("");

  $("#chips").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    $$("#chips button").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
    const f = b.dataset.f;
    $$(".row").forEach((r) => { r.hidden = !(f === "all" || r.dataset.tags.split(" ").includes(f)); });
  });

  /* hover preview that trails the cursor */
  const peek = $("#peek"), pv = $("video", peek);
  let mx = innerWidth / 2, my = innerHeight / 2, px = mx, py = my, peekOn = false;
  if (finePointer) {
    $$(".row__a").forEach((a) => {
      a.addEventListener("mouseenter", () => {
        if (pv.getAttribute("src") !== a.dataset.loop) { pv.src = a.dataset.loop; }
        pv.play().catch(() => {});
        peek.classList.add("on"); peekOn = true;
      });
      a.addEventListener("mouseleave", () => { peek.classList.remove("on"); peekOn = false; });
    });
  }

  /* mobile: autoplay card loops in view */
  const loopIO = new IntersectionObserver((ents) => {
    ents.forEach((en) => {
      const v = en.target;
      if (en.isIntersecting) {
        if (!v.src && v.dataset.src) v.src = v.dataset.src;
        v.play().catch(() => {});
      } else v.pause();
    });
  }, { rootMargin: "120px 0px", threshold: 0.25 });
  const watchRowVideos = () => { if (isMobile()) $$(".row__thumb video").forEach((v) => loopIO.observe(v)); };
  watchRowVideos();

  /* ---------- archive ---------- */
  const A = S.archive;
  $("#masonry").innerHTML = A.map((it, i) => it.type === "video"
    ? `<button class="tile rv" data-i="${i}" type="button" aria-label="${esc(it.label)} 영상 보기"><video muted loop playsinline preload="none" poster="${it.poster || ""}" data-src="${it.loop}"></video><span class="tile__play">▶ PLAY</span><span class="tile__cap">${esc(it.label)}</span></button>`
    : `<button class="tile rv" data-i="${i}" type="button" aria-label="${esc(it.label)} 크게 보기"><img src="${it.src}" alt="${esc(it.label)}" loading="lazy"><span class="tile__cap">${esc(it.label)}</span></button>`
  ).join("");
  $$("#masonry video").forEach((v) => loopIO.observe(v));
  const archiveImgs = A.map((it, i) => ({ ...it, i })).filter((it) => it.type === "img");
  $("#masonry").addEventListener("click", (e) => {
    const t = e.target.closest(".tile"); if (!t) return;
    const it = A[+t.dataset.i];
    if (it.type === "video") openModal({ type: "video", src: it.src, poster: it.poster, cap: it.label });
    else openGallery(archiveImgs.map((x) => ({ src: x.src, cap: x.label })), archiveImgs.findIndex((x) => x.i === +t.dataset.i));
  });

  /* ---------- about & contact ---------- */
  $("#bio").textContent = S.about.bio;
  $("#history").innerHTML = S.about.history.map(([d, t]) => `<li>${esc(t)}<span>${esc(d)}</span></li>`).join("");
  $("#license").innerHTML = S.about.license.map((t) => `<li>${esc(t)}</li>`).join("");
  $("#tools").innerHTML = S.about.tools.map((t) => `<span>${esc(t)}</span>`).join("");
  const mail = `mailto:${S.email}`;
  $("#mailBig").href = mail;
  $("#mail").href = mail; $("#mail b").textContent = S.email;
  $("#insta").href = S.instagram.url; $("#insta b").textContent = S.instagram.handle;
  $("#yt").href = S.youtube.url; $("#yt b").textContent = S.youtube.handle;

  /* ---------- reveal ---------- */
  const revIO = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); revIO.unobserve(en.target); } }), { threshold: 0.12 });
  $$(".rv").forEach((el) => revIO.observe(el));

  /* ---------- scroll: timecode + kinetic name ---------- */
  const tc = $("#tc"), nameChars = $$(".hero__name .ch");
  const RUNTIME = 180; // 스크롤 끝 = 00:03:00:00
  let ticking = false;
  const onScroll = () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? scrollY / max : 0;
      tc.textContent = tcText(p * RUNTIME);
      if (!reduce && document.body.classList.contains("loaded")) {
        const k = Math.min(scrollY / innerHeight, 1.2);
        nameChars.forEach((c, i) => {
          const sp = ((i * 37) % 11) / 10 + 0.4;
          c.style.transition = "transform .18s linear";
          c.style.transform = k > 0.001 ? `translateY(${(-k * 120 * sp).toFixed(1)}px)` : "translateY(0)";
        });
      }
      ticking = false;
    });
  };
  addEventListener("scroll", onScroll, { passive: true });

  /* ---------- cursor + peek follow ---------- */
  const cur = $(".cursor");
  if (finePointer) {
    addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; cur.style.transform = `translate(${mx}px, ${my}px)`; }, { passive: true });
    document.addEventListener("mouseover", (e) => cur.classList.toggle("big", !!e.target.closest("a, button, .compare")));
    const loop = () => {
      px += (mx - px) * 0.14; py += (my - py) * 0.14;
      if (peekOn) { peek.style.left = px + 40 + "px"; peek.style.top = py + "px"; }
      requestAnimationFrame(loop);
    };
    loop();
  }

  /* ---------- media modal ---------- */
  const modal = $("#modal"), stage = $("#mStage"), mcap = $("#mCap");
  let gal = null, galI = 0, lastFocus = null;
  function openModal({ type, src, poster, cap }) {
    lastFocus = document.activeElement;
    gal = null;
    stage.innerHTML = type === "video"
      ? `<video src="${src}" ${poster ? `poster="${poster}"` : ""} controls autoplay playsinline></video>`
      : `<img src="${src}" alt="${esc(cap || "")}">`;
    $$(".modal__nav", modal).forEach((b) => b.remove());
    mcap.textContent = cap || "";
    showModal();
  }
  function openGallery(list, i) {
    lastFocus = document.activeElement;
    gal = list; galI = Math.max(0, i);
    $$(".modal__nav", modal).forEach((b) => b.remove());
    if (list.length > 1) {
      modal.insertAdjacentHTML("beforeend", `<button class="modal__nav prev" type="button" aria-label="이전">←</button><button class="modal__nav next" type="button" aria-label="다음">→</button>`);
      $(".modal__nav.prev", modal).onclick = () => step(-1);
      $(".modal__nav.next", modal).onclick = () => step(1);
    }
    renderGal(); showModal();
  }
  function renderGal() { const g = gal[galI]; stage.innerHTML = `<img src="${g.src}" alt="${esc(g.cap || "")}">`; mcap.textContent = `${g.cap || ""}  ·  ${galI + 1} / ${gal.length}`; }
  function step(d) { if (!gal) return; galI = (galI + d + gal.length) % gal.length; renderGal(); }
  function showModal() { modal.hidden = false; document.body.classList.add("lock"); requestAnimationFrame(() => modal.classList.add("open")); $("#mClose").focus(); }
  function closeModal() {
    modal.classList.remove("open");
    setTimeout(() => { modal.hidden = true; stage.innerHTML = ""; if (!detail.classList.contains("open")) document.body.classList.remove("lock"); lastFocus?.focus?.(); }, 300);
  }
  $("#mClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal || e.target === stage) closeModal(); });

  /* ---------- project detail ---------- */
  const detail = $("#detail"), dBody = $("#dBody");
  const stillSrc = (id) => `assets/img/stills/${id}.jpg`;
  function renderDetail(p) {
    const idx = P.indexOf(p), next = P[(idx + 1) % P.length];
    const vids = p.videos || [{ src: p.video, poster: p.poster }];
    const players = vids.map((v) => `${v.label ? `<div class="player__label">${esc(v.label)}</div>` : ""}<div class="player"><video src="${v.src}" poster="${v.poster}" controls playsinline preload="metadata"></video></div>`).join("");
    let html = `
      <div class="d-kicker">WORK / ${String(idx + 1).padStart(2, "0")} — ${esc(p.kicker)}</div>
      <div class="d-head"><h1 class="d-title ${isKr(p.title) ? "kr" : ""}" id="dTitle">${esc(p.title)}</h1><p class="d-sum">${esc(p.summary)}</p></div>
      ${players}
      <div class="credits">${p.credits.map(([k, v]) => `<div><small>${esc(k)}</small>${v}</div>`).join("")}</div>
      <div class="d-body">${p.body.map((t) => `<p>${esc(t)}</p>`).join("")}</div>`;
    if (p.process) {
      const pr = p.process;
      html += `
      <div class="d-sec"><h3>Final ↔ Viewport</h3><span>손잡이를 좌우로 밀어 비교</span></div>
      <div class="compare" id="cmp" style="--x:52%"><img src="${pr.compare[0][0]}" alt="완성 화면"><img class="c-view" src="${pr.compare[0][1]}" alt="Maya·AE 작업 화면"><div class="c-h"></div><span class="c-tag l">FINAL</span><span class="c-tag r">VIEWPORT</span></div>
      <div class="compare-thumbs">${pr.compare.map((c, i) => `<button type="button" class="${i ? "" : "on"}" data-i="${i}" aria-label="비교 장면 ${i + 1}"><img src="${c[0]}" alt=""></button>`).join("")}</div>
      <div class="d-sec"><h3>Process</h3><span>POSTER · STEPS · VIEWPORT BREAKDOWN</span></div>
      <div class="process">
        <button class="process__poster" type="button" data-zoom="${pr.poster}" aria-label="포스터 크게 보기"><img src="${pr.poster}" alt="KYO 포스터" loading="lazy"></button>
        <ol class="steps">${pr.steps.map(([b, t], i) => `<li data-n="${String(i + 1).padStart(2, "0")}"><div><b>${esc(b)}</b>${esc(t)}</div></li>`).join("")}</ol>
        <div class="process__vp"><video src="${pr.viewport.src}" poster="${pr.viewport.poster}" muted loop playsinline autoplay preload="metadata"></video><div class="player__label">FINAL / VIEWPORT BREAKDOWN · 9:16</div></div>
      </div>`;
    }
    html += `
      <div class="d-sec"><h3>Stills</h3><span>${String(p.stills.length).padStart(2, "0")} FRAMES</span></div>
      <div class="stills">${p.stills.map((s, i) => `<button type="button" data-i="${i}" aria-label="스틸 ${i + 1} 크게 보기"><img src="${stillSrc(s)}" alt="" loading="lazy"></button>`).join("")}</div>
      ${p.note ? `<p class="d-note">${esc(p.note)}</p>` : ""}
      <a class="d-next" href="#/work/${next.id}"><span class="label">NEXT PROJECT →</span><b class="${isKr(next.title) ? "kr" : ""}">${esc(next.title)}</b></a>`;
    dBody.innerHTML = html;
    $("#dCrumb").textContent = `SW.LEE / WORK / ${p.id.toUpperCase()}`;

    $(".stills", dBody).addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      openGallery(p.stills.map((s, i) => ({ src: stillSrc(s), cap: `${p.title} — ${String(i + 1).padStart(2, "0")}` })), +b.dataset.i);
    });
    const zoom = $("[data-zoom]", dBody);
    if (zoom) zoom.addEventListener("click", () => openModal({ type: "img", src: zoom.dataset.zoom, cap: "KYO — A4 POSTER" }));
    const cmp = $("#cmp", dBody);
    if (cmp) setupCompare(cmp, p.process.compare);
  }

  function setupCompare(el, pairs) {
    const set = (clientX) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)) + "%");
    };
    let drag = false;
    el.addEventListener("pointerdown", (e) => { drag = true; el.setPointerCapture(e.pointerId); set(e.clientX); });
    el.addEventListener("pointermove", (e) => { if (drag || e.pointerType === "mouse") set(e.clientX); });
    el.addEventListener("pointerup", () => { drag = false; });
    el.tabIndex = 0; el.setAttribute("role", "slider"); el.setAttribute("aria-label", "완성 화면과 뷰포트 비교");
    el.addEventListener("keydown", (e) => {
      const cur = parseFloat(getComputedStyle(el).getPropertyValue("--x")) || 50;
      if (e.key === "ArrowLeft") el.style.setProperty("--x", Math.max(0, cur - 5) + "%");
      if (e.key === "ArrowRight") el.style.setProperty("--x", Math.min(100, cur + 5) + "%");
    });
    const thumbs = el.nextElementSibling;
    thumbs.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      const [f, v] = pairs[+b.dataset.i];
      const imgs = $$("img", el); imgs[0].src = f; imgs[1].src = v;
      $$("button", thumbs).forEach((x) => x.classList.toggle("on", x === b));
    });
  }

  let detailOpen = false, returnY = 0;
  function openDetail(id) {
    const p = P.find((x) => x.id === id);
    if (!p) return closeDetail();
    if (!detailOpen) returnY = scrollY;
    renderDetail(p);
    detail.hidden = false; detail.scrollTop = 0;
    document.body.classList.add("lock");
    requestAnimationFrame(() => detail.classList.add("open"));
    detailOpen = true;
    document.title = `${p.title} — 이성원 SUNGWON LEE`;
    setTimeout(() => $("#dClose").focus({ preventScroll: true }), 300);
  }
  function closeDetail() {
    if (!detailOpen) return;
    detail.classList.remove("open");
    $$("video", detail).forEach((v) => v.pause());
    document.body.classList.remove("lock");
    detailOpen = false;
    document.title = "이성원 SUNGWON LEE — Motion Graphic Designer";
    setTimeout(() => { if (!detailOpen) { detail.hidden = true; dBody.innerHTML = ""; } }, 750);
  }
  const route = () => {
    const m = location.hash.match(/^#\/work\/([\w-]+)/);
    if (m) openDetail(m[1]); else closeDetail();
  };
  addEventListener("hashchange", route);
  // 닫을 때 목록의 스크롤 위치를 그대로 유지 (해시만 지움)
  const leaveDetail = () => { history.pushState(null, "", location.pathname + location.search); closeDetail(); };
  $("#dClose").addEventListener("click", leaveDetail);
  route();

  /* ---------- keyboard ---------- */
  addEventListener("keydown", (e) => {
    if (!modal.hidden) {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
      return;
    }
    if (detailOpen && e.key === "Escape") leaveDetail();
  });

  addEventListener("resize", () => watchRowVideos());
})();
