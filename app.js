(function () {
  const DATA = window.TRIP_DATA;
  const CHECKLIST_KEY = "mukho_trip_checklist_v3";

  const state = {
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

  // Use query string (?lodging=...&s1_1=A...) so #section anchor clicks never wipe state
  function loadStateFromUrl() {
    const searchParams = new URLSearchParams(window.location.search);
    const hashParams = window.location.hash.includes("=")
      ? new URLSearchParams(window.location.hash.replace(/^#/, ""))
      : null;

    const params = searchParams.toString() ? searchParams : hashParams;
    if (!params) return;

    const lod = params.get("lodging");
    if (lod && DATA.lodgings[lod]) {
      state.lodging = lod;
    }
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
    Object.keys(state.selections).forEach((k) => {
      params.set(k, state.selections[k]);
    });
    const hash = window.location.hash.includes("=") ? "" : window.location.hash;
    const newUrl = window.location.pathname + "?" + params.toString() + hash;
    history.replaceState(null, "", newUrl);
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2300);
  }

  function getStatusTagClass(status) {
    const normalized = (status || "").replace(/\s+/g, "");
    if (normalized.includes("확인필요")) return "tag-yellow";
    if (status === "확인") return "tag-green";
    return "tag-neutral";
  }

  function getSelectedOption(slot) {
    const key = state.selections[slot.id] || slot.defaultOption;
    return slot.options.find((o) => o.key === key) || slot.options[0];
  }

  function renderLodgings() {
    const grid = document.getElementById("lodgingGrid");
    const banner = document.getElementById("lodgingBanner");
    grid.innerHTML = "";

    Object.values(DATA.lodgings).forEach((lod) => {
      const isSelected = state.lodging === lod.id;
      const card = document.createElement("div");
      card.className = "lodging-card" + (isSelected ? " active" : "");
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-pressed", String(isSelected));

      const mapBlocks = (lod.places || []).map((p) => {
        const naverUrl = `https://map.naver.com/p/search/${encodeURIComponent(p.query)}`;
        const kakaoUrl = `https://map.kakao.com/?q=${encodeURIComponent(p.query)}`;
        const labelHtml = lod.places.length > 1
          ? `<div style="font-size:12.5px; font-weight:700; color:var(--ink); margin-bottom:4px;">📍 ${p.label}</div>`
          : "";
        return `
          <div onclick="event.stopPropagation()">
            ${labelHtml}
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <a class="map-btn map-btn-naver map-btn-compact" href="${naverUrl}" target="_blank" rel="noopener noreferrer">N 네이버 지도</a>
              <a class="map-btn map-btn-kakao map-btn-compact" href="${kakaoUrl}" target="_blank" rel="noopener noreferrer">K 카카오맵</a>
            </div>
          </div>
        `;
      }).join("");

      card.innerHTML = `
        <div style="display:flex; flex-direction:column; gap:8px;">
          <div class="lodging-top">
            <span class="lodging-emoji" aria-hidden="true">${lod.emoji}</span>
            <span class="tag tag-${lod.tagStyle}">${lod.badge}</span>
          </div>
          <div class="lodging-name">${lod.name}</div>
          <div class="lodging-area">📍 ${lod.area}</div>
          <div class="lodging-price">💰 ${lod.priceText}</div>
          <p class="lodging-desc">${lod.summary}</p>
        </div>
        <div style="padding-top:10px; border-top:1px solid var(--border); display:flex; flex-direction:column; gap:10px;">
          ${mapBlocks}
        </div>
      `;

      const selectLodging = () => {
        state.lodging = lod.id;
        syncUrl();
        renderLodgings();
        renderBudget();
        showToast(`${lod.name} 선택 — 예산에 반영되었습니다.`);
      };

      card.addEventListener("click", selectLodging);
      card.addEventListener("keydown", (e) => {
        if (e.target.closest("a")) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectLodging();
        }
      });
      grid.appendChild(card);
    });

    const current = DATA.lodgings[state.lodging];
    banner.innerHTML = `
      <span class="tag tag-${current.tagStyle}">안전·이동 규칙</span>
      <span>${current.eveningRule}</span>
    `;
  }

  function renderBudget() {
    const lod = DATA.lodgings[state.lodging];
    let totalMin = 0;
    let totalMax = 0;

    const rows = [];

    DATA.fixedCosts.forEach((c) => {
      totalMin += c.min;
      totalMax += c.max;
      rows.push({
        category: c.label,
        detail: c.note,
        price: c.rangeText
      });
    });

    totalMin += lod.priceMin;
    totalMax += lod.priceMax;
    rows.push({
      category: "🏨 오션뷰 숙박 (1박)",
      detail: lod.name,
      price: lod.priceText
    });

    let actMin = 0;
    let actMax = 0;
    let taxiMin = 0;
    let taxiMax = 0;

    DATA.days.forEach((day) => {
      day.slots.forEach((slot) => {
        const opt = getSelectedOption(slot);
        actMin += opt.priceMin || 0;
        actMax += opt.priceMax || 0;
        taxiMin += opt.taxiMin || 0;
        taxiMax += opt.taxiMax || 0;
      });
    });

    totalMin += taxiMin;
    totalMax += taxiMax;
    rows.push({
      category: "🚕 저녁·밤 택시비 (선택 동선 자동 합산)",
      detail: taxiMax === 0 ? "택시 이동 없음" : "어달↔묵호·천곡동 음주 이동 택시비",
      price: taxiMax === 0 ? "0원" : `${formatKRW(taxiMin)} - ${formatKRW(taxiMax)}`
    });

    totalMin += actMin;
    totalMax += actMax;
    rows.push({
      category: "🍽️ 식사 · 카페 · 술 · 입장료 · 쇼핑 (선택 일정 합계)",
      detail: "현재 고른 Option A/B/C 기준 2인 합산",
      price: `${formatKRW(actMin)} - ${formatKRW(actMax)}`
    });

    const heroTotalEl = document.getElementById("heroBudgetTotal");
    const heroPerEl = document.getElementById("heroBudgetPerPerson");
    const minMan = Math.round(totalMin / 10000);
    const maxMan = Math.round(totalMax / 10000);
    const perMin = (totalMin / 20000).toFixed(1).replace(/\.0$/, "");
    const perMax = (totalMax / 20000).toFixed(1).replace(/\.0$/, "");

    heroTotalEl.textContent = `${minMan}만 - ${maxMan}만 원`;
    heroPerEl.textContent = `1인당 약 ${perMin}만 - ${perMax}만 원 (교통·택시·숙소·식비 모두 포함)`;

    const tbody = document.getElementById("budgetTableBody");
    tbody.innerHTML = "";
    rows.forEach((r) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td style="font-weight:600; color:var(--ink);">${r.category}</td>
        <td style="color:var(--ink-muted);">${r.detail}</td>
        <td class="mono" style="font-weight:600; color:var(--ink);">${r.price}</td>
      `;
      tbody.appendChild(tr);
    });

    const totalTr = document.createElement("tr");
    totalTr.className = "budget-total-row";
    totalTr.innerHTML = `
      <td>총 예상 예산 (2인 합계)</td>
      <td>1인당 약 ${formatKRW(Math.round(totalMin / 2))} - ${formatKRW(Math.round(totalMax / 2))}</td>
      <td class="mono">${formatKRW(totalMin)} - ${formatKRW(totalMax)}</td>
    `;
    tbody.appendChild(totalTr);
  }

  function renderThemeBalance() {
    const bar = document.getElementById("themeBalanceBar");
    const counts = {};
    const venueCounts = {};
    const venueNames = {
      dongbuk: "동북횟집",
      karamel: "카라멜스테이션",
      lighthouse: "묵호등대"
    };

    DATA.days.forEach((day) => {
      day.slots.forEach((slot) => {
        const opt = getSelectedOption(slot);
        (opt.themes || []).forEach((t) => {
          counts[t] = (counts[t] || 0) + 1;
        });
        (opt.venueIds || []).forEach((v) => {
          venueCounts[v] = (venueCounts[v] || 0) + 1;
        });
      });
    });

    const limitThemes = ["bookstore", "cafe", "seafood"];
    const overloaded = limitThemes.filter((t) => (counts[t] || 0) >= 3);
    const dupVenues = Object.keys(venueCounts).filter((v) => venueCounts[v] >= 2 && venueNames[v]);
    const heavyDrinking = (counts.bar || 0) >= 2;

    const warnings = [];
    if (overloaded.length > 0) {
      warnings.push(`테마 3곳 이상 중복: ${overloaded.map((t) => `${DATA.themeLabels[t]} (${counts[t]}곳)`).join(", ")}`);
    }
    if (dupVenues.length > 0) {
      warnings.push(`동일 장소 중복: ${dupVenues.map((v) => venueNames[v]).join(", ")}`);
    }
    if (heavyDrinking) {
      warnings.push("1일차 술 슬롯 2곳 이상 선택됨 — 다음 날 10:40 운전자는 주량 상한·22:30 금주 필수");
    }

    bar.classList.toggle("warning", warnings.length > 0);

    const statusHtml = warnings.length > 0
      ? `⚠️ ${warnings.join(" / ")}`
      : `✅ 테마 밸런스 & 안전 양호 — 책방·카페·횟집 중복 없고, 숙취운전 위험도 최소화되었습니다.`;

    const chipsHtml = Object.keys(DATA.themeLabels)
      .filter((t) => counts[t])
      .map((t) => {
        const isOver = (limitThemes.includes(t) && counts[t] >= 3) || (t === "bar" && counts[t] >= 2);
        return `<span class="tag ${isOver ? "tag-red" : "tag-neutral"}">${DATA.themeLabels[t]} · ${counts[t]}</span>`;
      })
      .join("");

    bar.innerHTML = `
      <div class="theme-balance-status">${statusHtml}</div>
      <div class="theme-counts">${chipsHtml}</div>
    `;
  }

  function renderSlotBody(slot) {
    const opt = getSelectedOption(slot);

    const mapRowsHtml = (opt.places || []).map((p) => {
      const naverUrl = `https://map.naver.com/p/search/${encodeURIComponent(p.query)}`;
      const kakaoUrl = `https://map.kakao.com/?q=${encodeURIComponent(p.query)}`;
      return `
        <div class="map-row">
          <span class="map-row-name">📍 ${p.label}</span>
          <div class="map-row-actions">
            <a class="map-btn map-btn-naver" href="${naverUrl}" target="_blank" rel="noopener noreferrer">N 네이버 지도</a>
            <a class="map-btn map-btn-kakao" href="${kakaoUrl}" target="_blank" rel="noopener noreferrer">K 카카오맵</a>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="slot-emoji-panel bg-${opt.emojiBg || "blue"}">
        <div class="slot-emoji-big" aria-hidden="true">${opt.emoji}</div>
        <div class="slot-emoji-sub">${opt.emojiSub || ""}</div>
        <div class="slot-price-pill">💰 ${opt.priceText}</div>
      </div>
      <div class="slot-content">
        <div>
          <div class="slot-top-row">
            <h3 class="place-name">${opt.name}</h3>
            <div class="badges-row">
              <span class="tag tag-${opt.tagStyle}">${opt.category}</span>
              <span class="tag ${getStatusTagClass(opt.status)}">${opt.status}</span>
            </div>
          </div>
          <p class="place-desc" style="margin-top:10px;">${opt.description}</p>
        </div>

        <div class="review-box">
          <div class="review-head">
            <span class="pm-item-label" style="margin-bottom:0;">RATING &amp; KEY REVIEWS</span>
            <span class="review-rating">⭐ ${opt.rating || "지도에서 확인"}</span>
          </div>
          <p class="review-text">${opt.reviewSummary || ""}</p>
        </div>

        <div class="place-meta-grid">
          <div>
            <div class="pm-item-label">LOCATION</div>
            <div class="pm-item-val">${opt.location}</div>
          </div>
          <div>
            <div class="pm-item-label">MOVE / BUFFER</div>
            <div class="pm-item-val">${opt.driveTime}</div>
          </div>
          <div>
            <div class="pm-item-label">HOURS</div>
            <div class="pm-item-val">${opt.hours}</div>
          </div>
          <div>
            <div class="pm-item-label">ESTIMATED PRICE (2인)</div>
            <div class="pm-item-val">${opt.priceText}</div>
          </div>
        </div>

        <div class="place-tip"><strong>💡 TIP</strong> ${opt.tip}</div>

        <div class="map-links-section">
          ${mapRowsHtml}
        </div>
      </div>
    `;
  }

  function renderDays() {
    const container = document.getElementById("daysContainer");
    container.innerHTML = "";

    DATA.days.forEach((day) => {
      const section = document.createElement("section");
      section.className = "section reveal visible";
      section.id = day.id;

      const header = document.createElement("div");
      header.className = "section-header";
      header.innerHTML = `
        <div>
          <div class="section-eyebrow">${day.label} · ${day.date}</div>
          <h2 class="section-title">${day.theme}</h2>
        </div>
        <div class="section-meta">${day.driveSummary}</div>
      `;
      section.appendChild(header);

      const stack = document.createElement("div");
      stack.className = "slots-stack";

      day.slots.forEach((slot) => {
        const card = document.createElement("article");
        card.className = "slot-card";
        card.id = slot.id;

        const slotHeader = document.createElement("div");
        slotHeader.className = "slot-header";

        const heading = document.createElement("div");
        heading.className = "slot-heading";
        heading.innerHTML = `
          <span class="slot-time">${slot.time}</span>
          <span class="slot-title">${slot.title}</span>
        `;
        slotHeader.appendChild(heading);

        if (slot.options.length > 1) {
          const tabs = document.createElement("div");
          tabs.className = "option-tabs";
          tabs.setAttribute("role", "tablist");

          slot.options.forEach((opt) => {
            const isSelected = state.selections[slot.id] === opt.key;
            const tab = document.createElement("button");
            tab.type = "button";
            tab.setAttribute("role", "tab");
            tab.setAttribute("aria-selected", String(isSelected));
            tab.className = "option-tab" + (isSelected ? " active" : "");
            tab.textContent = `Option ${opt.key}`;
            tab.addEventListener("click", () => {
              state.selections[slot.id] = opt.key;
              syncUrl();
              tabs.querySelectorAll(".option-tab").forEach((t) => {
                t.classList.remove("active");
                t.setAttribute("aria-selected", "false");
              });
              tab.classList.add("active");
              tab.setAttribute("aria-selected", "true");
              body.innerHTML = renderSlotBody(slot);
              renderSummary();
              renderThemeBalance();
              renderBudget();
            });
            tabs.appendChild(tab);
          });
          slotHeader.appendChild(tabs);
        }

        const body = document.createElement("div");
        body.className = "slot-body";
        body.innerHTML = renderSlotBody(slot);

        card.appendChild(slotHeader);
        card.appendChild(body);
        stack.appendChild(card);

        if (slot.bufferAfter) {
          const conn = document.createElement("div");
          conn.className = "buffer-connector";
          conn.innerHTML = `<span class="buffer-pill">${slot.bufferAfter}</span>`;
          stack.appendChild(conn);
        }
      });

      section.appendChild(stack);
      container.appendChild(section);
    });
  }

  function renderSummary() {
    const list = document.getElementById("summaryList");
    list.innerHTML = "";

    DATA.days.forEach((day) => {
      day.slots.forEach((slot) => {
        const opt = getSelectedOption(slot);
        const row = document.createElement("div");
        row.className = "summary-row";
        row.innerHTML = `
          <span class="summary-time">${day.weekday} ${slot.time.split(" ")[0]}</span>
          <span class="tag tag-neutral" style="padding:1px 6px; font-size:10.5px;">${opt.key}</span>
          <a href="#${slot.id}" class="summary-name">${opt.emoji} ${opt.name}</a>
        `;
        list.appendChild(row);
      });
    });
  }

  function renderInsights() {
    const grid = document.getElementById("insightsGrid");
    grid.innerHTML = "";
    DATA.claudeInsights.forEach((item) => {
      const badgeClass =
        item.severity === "CRITICAL" ? "tag-red" :
        item.severity === "HIGH" ? "tag-yellow" : "tag-blue";
      const card = document.createElement("div");
      card.className = "insight-card";
      card.innerHTML = `
        <span class="tag ${badgeClass}">${item.severity}</span>
        <h3 class="insight-title">${item.title}</h3>
        <p class="insight-detail">${item.detail}</p>
      `;
      grid.appendChild(card);
    });
  }

  function renderRouteTable() {
    const tbody = document.getElementById("routeTableBody");
    tbody.innerHTML = "";
    DATA.routeTable.forEach((row) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td style="font-weight:600; color:var(--ink);">${row.leg}</td>
        <td class="mono">${row.distance}</td>
        <td class="mono">${row.duration}</td>
        <td style="color:var(--ink-muted);">${row.note}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  function renderChecklist() {
    const container = document.getElementById("checklistContainer");
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(CHECKLIST_KEY) || "{}");
    } catch (_) {}

    container.innerHTML = "";
    DATA.checklist.forEach((item) => {
      const label = document.createElement("label");
      label.className = "check-item" + (saved[item.id] ? " checked" : "");
      label.innerHTML = `
        <input type="checkbox" ${saved[item.id] ? "checked" : ""} />
        <span class="check-timing">${item.timing}</span>
        <span class="check-text">${item.text}</span>
      `;
      const input = label.querySelector("input");
      input.addEventListener("change", () => {
        saved[item.id] = input.checked;
        label.classList.toggle("checked", input.checked);
        try {
          localStorage.setItem(CHECKLIST_KEY, JSON.stringify(saved));
        } catch (_) {}
      });
      container.appendChild(label);
    });
  }

  function copyShareLink() {
    syncUrl();
    const url = window.location.origin + window.location.pathname + window.location.search;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => {
        showToast("현재 선택한 일정·숙소 조합 링크가 복사되었습니다.");
      }).catch(() => {
        showToast("주소창의 URL을 복사해 공유해 주세요.");
      });
    } else {
      showToast("주소창의 URL을 복사해 공유해 주세요.");
    }
  }

  function resetToDefaults() {
    state.lodging = "eodalDamda";
    DATA.days.forEach((day) => {
      day.slots.forEach((slot) => {
        state.selections[slot.id] = slot.defaultOption;
      });
    });
    syncUrl();
    renderLodgings();
    renderDays();
    renderSummary();
    renderThemeBalance();
    renderBudget();
    showToast("기본 추천 조합으로 초기화되었습니다.");
  }

  function setupObserver() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }

  // Boot
  loadStateFromUrl();
  renderLodgings();
  renderDays();
  renderSummary();
  renderThemeBalance();
  renderBudget();
  renderInsights();
  renderRouteTable();
  renderChecklist();
  setupObserver();

  document.getElementById("shareBtn").addEventListener("click", copyShareLink);
  document.getElementById("shareBtnInline").addEventListener("click", copyShareLink);
  document.getElementById("resetBtn").addEventListener("click", resetToDefaults);
})();
