(function () {
  const DATA = window.TRIP_DATA;
  const CHECKLIST_KEY = "mukho_trip_checklist_v1";

  const state = {
    lodging: "balhan",
    selections: {}
  };

  // Initialize defaults
  DATA.days.forEach((day) => {
    day.slots.forEach((slot) => {
      state.selections[slot.id] = slot.defaultOption;
    });
  });

  // Parse URL hash (#lodging=balhan&s1_1=A...)
  function loadStateFromHash() {
    const raw = window.location.hash.replace(/^#/, "");
    if (!raw) return;
    const params = new URLSearchParams(raw);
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

  function syncHash() {
    const params = new URLSearchParams();
    params.set("lodging", state.lodging);
    Object.keys(state.selections).forEach((k) => {
      params.set(k, state.selections[k]);
    });
    const newHash = "#" + params.toString();
    if (window.location.hash !== newHash) {
      history.replaceState(null, "", newHash);
    }
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function getStatusTagClass(status) {
    if (status === "확인") return "tag-green";
    if (status.includes("확인 필요")) return "tag-yellow";
    return "tag-neutral";
  }

  function renderLodgings() {
    const grid = document.getElementById("lodgingGrid");
    const banner = document.getElementById("lodgingBanner");
    grid.innerHTML = "";

    Object.values(DATA.lodgings).forEach((lod) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lodging-card" + (state.lodging === lod.id ? " active" : "");
      btn.innerHTML = `
        <div class="lodging-top">
          <span class="lodging-name">${lod.name}</span>
          <span class="tag tag-${lod.tagStyle}">${lod.badge}</span>
        </div>
        <div class="lodging-example">${lod.example}</div>
        <p class="lodging-desc">${lod.summary}</p>
      `;
      btn.addEventListener("click", () => {
        state.lodging = lod.id;
        syncHash();
        renderLodgings();
        renderDays();
        renderSummary();
        showToast(`${lod.name} 기준으로 저녁 동선이 업데이트되었습니다.`);
      });
      grid.appendChild(btn);
    });

    const current = DATA.lodgings[state.lodging];
    banner.innerHTML = `
      <span class="tag tag-${current.tagStyle}">RULE</span>
      <span>${current.eveningRule}</span>
    `;
  }

  function renderSlotBody(slot) {
    const selectedKey = state.selections[slot.id] || slot.defaultOption;
    const opt = slot.options.find((o) => o.key === selectedKey) || slot.options[0];
    const driveDisplay = opt.driveTimeByLodging
      ? opt.driveTimeByLodging[state.lodging]
      : opt.driveTime;

    const mapChipsHtml = (opt.places || []).map((p) => {
      const naverUrl = `https://map.naver.com/p/search/${encodeURIComponent(p.query)}`;
      const kakaoUrl = `https://map.kakao.com/?q=${encodeURIComponent(p.query)}`;
      return `
        <div class="place-map-chip">
          <span class="place-map-chip-name">${p.label}</span>
          <a class="map-btn map-btn-naver" href="${naverUrl}" target="_blank" rel="noopener noreferrer">네이버맵</a>
          <a class="map-btn map-btn-kakao" href="${kakaoUrl}" target="_blank" rel="noopener noreferrer">카카오맵</a>
        </div>
      `;
    }).join("");

    return `
      <div class="slot-media">
        <img src="${opt.image}" alt="${opt.imageCaption}" loading="lazy" />
        <div class="photo-grain" aria-hidden="true"></div>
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
            <span class="review-rating">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M8 1.3l2.06 4.18 4.61.67-3.34 3.25.79 4.6L8 11.83 3.88 14l.79-4.6L1.33 6.15l4.61-.67L8 1.3z"/>
              </svg>
              <span>${opt.rating || "지도에서 확인"}</span>
            </span>
          </div>
          <p class="review-text">${opt.reviewSummary || ""}</p>
        </div>

        <div class="place-meta-grid">
          <div>
            <div class="pm-item-label">LOCATION</div>
            <div class="pm-item-val">${opt.location}</div>
          </div>
          <div>
            <div class="pm-item-label">MOVE / ACCESS</div>
            <div class="pm-item-val">${driveDisplay}</div>
          </div>
          <div>
            <div class="pm-item-label">HOURS</div>
            <div class="pm-item-val">${opt.hours}</div>
          </div>
        </div>

        <div class="place-footer">
          <div class="place-tip"><strong>TIP</strong> ${opt.tip}</div>
        </div>

        <div class="map-links-group">
          ${mapChipsHtml}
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
            const tab = document.createElement("button");
            tab.type = "button";
            tab.className = "option-tab" + (state.selections[slot.id] === opt.key ? " active" : "");
            tab.textContent = `Option ${opt.key}`;
            tab.addEventListener("click", () => {
              state.selections[slot.id] = opt.key;
              syncHash();
              tabs.querySelectorAll(".option-tab").forEach((t) => t.classList.remove("active"));
              tab.classList.add("active");
              body.innerHTML = renderSlotBody(slot);
              renderSummary();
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
        const key = state.selections[slot.id] || slot.defaultOption;
        const opt = slot.options.find((o) => o.key === key) || slot.options[0];
        const row = document.createElement("div");
        row.className = "summary-row";
        row.innerHTML = `
          <span class="summary-time">${day.label === "DAY 01" ? "토" : "일"} ${slot.time.split(" ")[0]}</span>
          <span class="tag tag-neutral" style="padding:1px 6px; font-size:10px;">${key}</span>
          <a href="#${slot.id}" class="summary-name" style="text-decoration:none; color:var(--ink);">${opt.name}</a>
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
        <td style="font-weight:500; color:var(--ink);">${row.leg}</td>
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
    syncHash();
    const url = window.location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => {
        showToast("현재 선택한 일정 조합 링크가 복사되었습니다.");
      }).catch(() => {
        showToast("주소창의 URL을 복사해 공유해 주세요.");
      });
    } else {
      showToast("주소창의 URL을 복사해 공유해 주세요.");
    }
  }

  function resetToDefaults() {
    state.lodging = "balhan";
    DATA.days.forEach((day) => {
      day.slots.forEach((slot) => {
        state.selections[slot.id] = slot.defaultOption;
      });
    });
    syncHash();
    renderLodgings();
    renderDays();
    renderSummary();
    showToast("기본 추천 조합으로 초기화되었습니다.");
  }

  function setupObserver() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }

  // Boot
  loadStateFromHash();
  syncHash();
  renderLodgings();
  renderDays();
  renderSummary();
  renderInsights();
  renderRouteTable();
  renderChecklist();
  setupObserver();

  document.getElementById("shareBtn").addEventListener("click", copyShareLink);
  document.getElementById("shareBtnInline").addEventListener("click", copyShareLink);
  document.getElementById("resetBtn").addEventListener("click", resetToDefaults);
})();
