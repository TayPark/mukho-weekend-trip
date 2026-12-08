(function () {
  const DATA = window.TRIP_DATA;
  const CHECKLIST_KEY = "mukho_trip_checklist_v4";

  const state = {
    tab: "day1",
    lodging: "eodalDamda",
    selections: {}
  };

  DATA.days.forEach((day) => {
    day.slots.forEach((slot) => {
      state.selections[slot.id] = slot.defaultOption;
    });
  });

  function formatKRW(num) {
    return num.toLocaleString("ko-KR") + "원";
  }

  function loadStateFromUrl() {
    const params = new URLSearchParams(window.location.search);
    if (!params.toString()) return;
    const lod = params.get("lodging");
    if (lod && DATA.lodgings[lod]) state.lodging = lod;
    DATA.days.forEach((day) => {
      day.slots.forEach((slot) => {
        const val = params.get(slot.id);
        if (val && slot.options.some((o) => o.key === val)) {
          state.selections[slot.id] = val;
        }
      });
    });
  }

  function syncUrl() {
    const params = new URLSearchParams();
    params.set("lodging", state.lodging);
    Object.keys(state.selections).forEach((k) => params.set(k, state.selections[k]));
    history.replaceState(null, "", window.location.pathname + "?" + params.toString());
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2000);
  }

  function getSelectedOption(slot) {
    const key = state.selections[slot.id] || slot.defaultOption;
    return slot.options.find((o) => o.key === key) || slot.options[0];
  }

  function buildMapButtons(places) {
    if (!places || !places.length) return "";
    return `
      <div class="map-group" onclick="event.stopPropagation()">
        ${places.map((p) => {
          const naverUrl = `https://map.naver.com/p/search/${encodeURIComponent(p.query)}`;
          const kakaoUrl = `https://map.kakao.com/?q=${encodeURIComponent(p.query)}`;
          const label = places.length > 1 ? `<div class="map-place-label">📍 ${p.label}</div>` : "";
          return `
            <div class="map-place-line">
              ${label}
              <div class="map-btn-pair">
                <a class="map-btn map-btn-naver" href="${naverUrl}" target="_blank" rel="noopener noreferrer">N 네이버맵</a>
                <a class="map-btn map-btn-kakao" href="${kakaoUrl}" target="_blank" rel="noopener noreferrer">K 카카오맵</a>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderTimetable(day) {
    const root = document.getElementById("timetable-" + day.id);
    root.innerHTML = "";

    day.slots.forEach((slot) => {
      const block = document.createElement("article");
      block.className = "time-block";

      const selectedKey = state.selections[slot.id] || slot.defaultOption;

      const optionsHtml = slot.options.map((opt) => {
        const isSel = opt.key === selectedKey;
        return `
          <div class="opt-row ${isSel ? "selected" : ""}" data-slot="${slot.id}" data-key="${opt.key}">
            <div class="opt-line-top">
              <span class="opt-key key-${opt.key}">${opt.key}</span>
              <div class="opt-main">
                <div class="opt-headline">
                  ${opt.emoji} ${opt.category} - ${opt.name}
                  ${isSel ? '<span class="opt-selected-mark">선택됨</span>' : ""}
                </div>
                <div class="opt-meta">
                  <span>💰 <strong>${opt.priceText.split("(")[0].trim()}</strong></span>
                  <span>⭐ ${opt.rating}</span>
                  <span>🕒 ${opt.hours}</span>
                </div>
                ${isSel ? `<div class="opt-review">💡 ${opt.tip}</div>` : ""}
                ${buildMapButtons(opt.places)}
              </div>
            </div>
          </div>
        `;
      }).join("");

      block.innerHTML = `
        <div class="time-header">
          <span class="time-badge">${slot.time}</span>
          <span class="time-title">${slot.title}</span>
        </div>
        <div class="options-list">${optionsHtml}</div>
      `;

      block.querySelectorAll(".opt-row").forEach((row) => {
        row.addEventListener("click", (e) => {
          if (e.target.closest("a")) return;
          const sid = row.getAttribute("data-slot");
          const key = row.getAttribute("data-key");
          if (state.selections[sid] === key) return;
          state.selections[sid] = key;
          syncUrl();
          renderTimetable(day);
          renderStatusAndBudget();
          showToast(`Option ${key} 선택됨`);
        });
      });

      root.appendChild(block);

      if (slot.bufferAfter) {
        const buf = document.createElement("div");
        buf.className = "buffer-line";
        buf.innerHTML = `<span class="buffer-tag">${slot.bufferAfter}</span>`;
        root.appendChild(buf);
      }
    });
  }

  function renderLodgings() {
    const list = document.getElementById("lodgingList");
    list.innerHTML = "";
    Object.values(DATA.lodgings).forEach((lod) => {
      const isSel = state.lodging === lod.id;
      const div = document.createElement("div");
      div.className = "lodging-item" + (isSel ? " active" : "");
      div.innerHTML = `
        <div class="lodging-head">
          <span class="lodging-title">${lod.emoji} ${lod.name}</span>
          ${isSel ? '<span class="opt-selected-mark">선택됨</span>' : ""}
        </div>
        <div class="lodging-price">💰 ${lod.priceText}</div>
        <p class="lodging-desc">${lod.summary}</p>
        ${buildMapButtons(lod.places)}
      `;
      div.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        state.lodging = lod.id;
        syncUrl();
        renderLodgings();
        renderStatusAndBudget();
        showToast(`${lod.name} 선택됨`);
      });
      list.appendChild(div);
    });
  }

  function renderStatusAndBudget() {
    const lod = DATA.lodgings[state.lodging];
    let totalMin = 0;
    let totalMax = 0;
    const rows = [];

    DATA.fixedCosts.forEach((c) => {
      totalMin += c.min;
      totalMax += c.max;
      rows.push({ label: c.label, price: c.rangeText });
    });

    totalMin += lod.priceMin;
    totalMax += lod.priceMax;
    rows.push({ label: `🏨 ${lod.name}`, price: lod.priceText });

    let actMin = 0, actMax = 0, taxiMin = 0, taxiMax = 0;
    const counts = {};
    const venueCounts = {};
    const venueNames = { dongbuk: "동북횟집", karamel: "카라멜스테이션", lighthouse: "묵호등대" };

    DATA.days.forEach((day) => {
      day.slots.forEach((slot) => {
        const opt = getSelectedOption(slot);
        actMin += opt.priceMin || 0;
        actMax += opt.priceMax || 0;
        taxiMin += opt.taxiMin || 0;
        taxiMax += opt.taxiMax || 0;
        (opt.themes || []).forEach((t) => { counts[t] = (counts[t] || 0) + 1; });
        (opt.venueIds || []).forEach((v) => { venueCounts[v] = (venueCounts[v] || 0) + 1; });
      });
    });

    totalMin += taxiMin + actMin;
    totalMax += taxiMax + actMax;

    rows.push({
      label: "🚕 저녁·밤 택시비 (동적 합산)",
      price: taxiMax === 0 ? "0원" : `${formatKRW(taxiMin)} - ${formatKRW(taxiMax)}`
    });
    rows.push({
      label: "🍽️ 식사·카페·술·쇼핑 합계",
      price: `${formatKRW(actMin)} - ${formatKRW(actMax)}`
    });

    // Top compact strip
    const minMan = Math.round(totalMin / 10000);
    const maxMan = Math.round(totalMax / 10000);
    document.getElementById("liveBudgetPill").textContent = `💰 2인 약 ${minMan}만 - ${maxMan}만원`;

    // Theme & venue duplicate check
    const limitThemes = ["bookstore", "cafe", "seafood"];
    const overloaded = limitThemes.filter((t) => (counts[t] || 0) >= 3);
    const dupVenues = Object.keys(venueCounts).filter((v) => venueCounts[v] >= 2 && venueNames[v]);

    const balEl = document.getElementById("liveBalancePill");
    if (overloaded.length || dupVenues.length) {
      balEl.classList.add("warn");
      const msg = overloaded.length
        ? `⚠️ ${DATA.themeLabels[overloaded[0]]} ${counts[overloaded[0]]}곳 중복`
        : `⚠️ ${venueNames[dupVenues[0]]} 중복`;
      balEl.textContent = msg;
    } else {
      balEl.classList.remove("warn");
      balEl.textContent = "✅ 테마 밸런스 양호";
    }

    // Detailed budget card
    const card = document.getElementById("budgetCard");
    card.innerHTML = rows.map((r) => `
      <div class="budget-row">
        <span>${r.label}</span>
        <span class="budget-price">${r.price}</span>
      </div>
    `).join("") + `
      <div class="budget-row total">
        <span>총 예상 예산 (2인)</span>
        <span class="budget-price">${formatKRW(totalMin)} - ${formatKRW(totalMax)}</span>
      </div>
    `;
  }

  function renderChecklist() {
    const card = document.getElementById("checklistCard");
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(CHECKLIST_KEY) || "{}"); } catch (_) {}

    card.innerHTML = "";
    DATA.checklist.forEach((item) => {
      const label = document.createElement("label");
      label.className = "check-row" + (saved[item.id] ? " checked" : "");
      label.innerHTML = `
        <input type="checkbox" ${saved[item.id] ? "checked" : ""} />
        <span><strong>[${item.timing}]</strong> ${item.text}</span>
      `;
      const input = label.querySelector("input");
      input.addEventListener("change", () => {
        saved[item.id] = input.checked;
        label.classList.toggle("checked", input.checked);
        try { localStorage.setItem(CHECKLIST_KEY, JSON.stringify(saved)); } catch (_) {}
      });
      card.appendChild(label);
    });
  }

  function setupTabs() {
    const tabs = document.querySelectorAll(".seg-tab");
    const panels = document.querySelectorAll(".tab-panel");
    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab");
        tabs.forEach((t) => {
          const on = t === btn;
          t.classList.toggle("active", on);
          t.setAttribute("aria-selected", String(on));
        });
        panels.forEach((p) => p.classList.toggle("active", p.id === "panel-" + target));
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function copyShareLink() {
    syncUrl();
    const url = window.location.origin + window.location.pathname + window.location.search;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url)
        .then(() => showToast("선택한 시간표 링크가 복사되었습니다."))
        .catch(() => showToast("주소창 URL을 복사해 공유해 주세요."));
    } else {
      showToast("주소창 URL을 복사해 공유해 주세요.");
    }
  }

  function resetAll() {
    state.lodging = "eodalDamda";
    DATA.days.forEach((d) => d.slots.forEach((s) => { state.selections[s.id] = s.defaultOption; }));
    syncUrl();
    DATA.days.forEach(renderTimetable);
    renderLodgings();
    renderStatusAndBudget();
    showToast("기본 추천 조합으로 초기화되었습니다.");
  }

  // Boot
  loadStateFromUrl();
  DATA.days.forEach(renderTimetable);
  renderLodgings();
  renderStatusAndBudget();
  renderChecklist();
  setupTabs();

  window.addEventListener("popstate", () => {
    loadStateFromUrl();
    DATA.days.forEach(renderTimetable);
    renderLodgings();
    renderStatusAndBudget();
  });

  document.getElementById("shareBtn").addEventListener("click", copyShareLink);
  document.getElementById("resetBtn").addEventListener("click", resetAll);
})();
