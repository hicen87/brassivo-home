(() => {
  const root = document.querySelector("#commerce-root");
  if (!root) return;
  const dataset = window.BRASSIVO_COMMERCE_DATA;
  if (!dataset || !Array.isArray(dataset.stages) || !dataset.stages.length) {
    root.innerHTML = '<p class="unavailable">实体长坡任务清单暂未加载。</p>';
    return;
  }

  const STORAGE_KEY = "brassivo_commerce_longslope_v1";
  const escapeHTML = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  const loadDoneSet = () => {
    try {
      const raw = window.localStorage?.getItem(STORAGE_KEY);
      if (!raw) return new Set();
      const arr = JSON.parse(raw);
      return new Set(Array.isArray(arr) ? arr.map(String) : []);
    } catch {
      return new Set();
    }
  };

  const saveDoneSet = (set) => {
    try {
      window.localStorage?.setItem(STORAGE_KEY, JSON.stringify([...set]));
    } catch {}
  };

  const state = {
    done: loadDoneSet(),
    statusFilter: "all", // all | todo | done
    channelFilter: "all", // all | Amazon | 独立站 | 全渠道
  };

  const dateEl = document.querySelector("#commerce-updated-at");
  if (dateEl && dataset.updatedAt) {
    dateEl.textContent = dataset.updatedAt;
  }

  const allTasks = dataset.stages.flatMap((st) => st.tasks || []);

  const matchesFilter = (task) => {
    const isDone = state.done.has(task.id);
    if (state.statusFilter === "todo" && isDone) return false;
    if (state.statusFilter === "done" && !isDone) return false;
    if (state.channelFilter !== "all" && task.channel !== state.channelFilter) return false;
    return true;
  };

  const render = () => {
    const totalCount = allTasks.length;
    const doneCount = allTasks.filter((t) => state.done.has(t.id)).length;
    const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

    const statusTabs = [
      { id: "all", label: `全部任务 (${totalCount})` },
      { id: "todo", label: `待推进 (${totalCount - doneCount})` },
      { id: "done", label: `已完成 (${doneCount})` },
    ];
    const channelTabs = [
      { id: "all", label: "全部渠道" },
      { id: "Amazon", label: "Amazon" },
      { id: "独立站", label: "独立站" },
      { id: "全渠道", label: "全渠道" },
    ];

    const stagesHtml = dataset.stages.map((stage) => {
      const stTasks = stage.tasks || [];
      const stDone = stTasks.filter((t) => state.done.has(t.id)).length;
      const stPct = stTasks.length ? Math.round((stDone / stTasks.length) * 100) : 0;
      const visibleTasks = stTasks.filter(matchesFilter);
      if (!visibleTasks.length) return "";
      return `
        <article class="stage-card is-${escapeHTML(stage.tone || "core")}" id="stage-${escapeHTML(stage.id)}">
          <div class="stage-head">
            <div class="stage-meta">
              <span class="priority-pill is-${escapeHTML(stage.tone || "core")}">${escapeHTML(stage.priority)}</span>
              <span class="channel-pill">${escapeHTML(stage.channel)}</span>
              <span class="principle-text">${escapeHTML(stage.principle)}</span>
            </div>
            <div class="stage-progress-box">
              <strong>${stDone} / ${stTasks.length}</strong>
              <div class="stage-mini-bar" aria-hidden="true"><span style="width:${stPct}%"></span></div>
            </div>
          </div>
          <h3 class="stage-title">${escapeHTML(stage.title)}</h3>
          <p class="stage-rationale"><strong>巴菲特底层逻辑：</strong>${escapeHTML(stage.rationale)}</p>
          <ul class="task-list">
            ${visibleTasks.map((t) => {
              const checked = state.done.has(t.id);
              return `
                <li class="task-item${checked ? " is-done" : ""}">
                  <label class="task-check-wrap">
                    <input type="checkbox" class="task-checkbox" data-task-id="${escapeHTML(t.id)}"${checked ? " checked" : ""}>
                    <span class="task-body">
                      <span class="task-title-row">
                        <strong>${escapeHTML(t.title)}</strong>
                        <span class="task-ch-tag">${escapeHTML(t.channel)}</span>
                      </span>
                      <span class="task-detail">${escapeHTML(t.detail)}</span>
                      <span class="task-kpi">${escapeHTML(t.kpi)}</span>
                    </span>
                  </label>
                </li>
              `;
            }).join("")}
          </ul>
        </article>
      `;
    }).join("");

    root.innerHTML = `
      <div class="progress-hero">
        <div class="progress-hero-top">
          <div>
            <span class="progress-kicker">EXECUTION PROGRESS ／ 长坡厚雪推进总进度</span>
            <p class="progress-note">${escapeHTML(dataset.frameworkNote || "")}</p>
          </div>
          <div class="progress-stat">
            <strong>${pct}%</strong>
            <small>已完成 ${doneCount} / ${totalCount} 项</small>
          </div>
        </div>
        <div class="progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="总体优化任务完成进度">
          <span style="width:${pct}%"></span>
        </div>
        <div class="toolbar">
          <div class="filter-group" role="tablist" aria-label="按状态筛选">
            ${statusTabs.map((tb) => `<button type="button" class="filter-btn${state.statusFilter === tb.id ? " is-active" : ""}" data-status="${escapeHTML(tb.id)}">${escapeHTML(tb.label)}</button>`).join("")}
          </div>
          <div class="filter-group" role="tablist" aria-label="按渠道筛选">
            ${channelTabs.map((tb) => `<button type="button" class="filter-btn${state.channelFilter === tb.id ? " is-active" : ""}" data-channel="${escapeHTML(tb.id)}">${escapeHTML(tb.label)}</button>`).join("")}
          </div>
          ${doneCount > 0 ? `<button type="button" class="reset-btn" data-action="reset">重置本地勾选</button>` : ""}
        </div>
      </div>

      ${Array.isArray(dataset.industryCoordinates) && dataset.industryCoordinates.length ? `
        <div class="coord-grid" aria-label="行业基因与三重周期坐标">
          ${dataset.industryCoordinates.map((c) => `
            <article class="coord-card">
              <span>${escapeHTML(c.tag)}</span>
              <h3>${escapeHTML(c.title)}</h3>
              <p>${escapeHTML(c.detail)}</p>
            </article>
          `).join("")}
        </div>
      ` : ""}

      <div class="stage-stack">
        ${stagesHtml || '<p class="unavailable">当前筛选条件下暂无匹配任务。</p>'}
      </div>

      ${Array.isArray(dataset.neverList) && dataset.neverList.length ? `
        <section class="never-section" aria-labelledby="never-title">
          <div class="section-heading">
            <span>DO NOT DO LIST</span>
            <h2 id="never-title">实体出海不为清单（四条纪律红线）</h2>
            <small>少犯致命错误，比追逐风口更重要</small>
          </div>
          <div class="never-grid">
            ${dataset.neverList.map((n, idx) => `
              <article class="never-card">
                <span class="never-idx">0${idx + 1}</span>
                <h3>${escapeHTML(n.title)}</h3>
                <p>${escapeHTML(n.detail)}</p>
              </article>
            `).join("")}
          </div>
        </section>
      ` : ""}
    `;
  };

  root.addEventListener("change", (ev) => {
    const cb = ev.target.closest(".task-checkbox");
    if (!cb) return;
    const id = cb.dataset.taskId;
    if (!id) return;
    if (cb.checked) state.done.add(id);
    else state.done.delete(id);
    saveDoneSet(state.done);
    render();
  });

  root.addEventListener("click", (ev) => {
    const btn = ev.target.closest("button");
    if (!btn) return;
    if (btn.dataset.status) {
      state.statusFilter = btn.dataset.status;
      render();
      return;
    }
    if (btn.dataset.channel) {
      state.channelFilter = btn.dataset.channel;
      render();
      return;
    }
    if (btn.dataset.action === "reset") {
      state.done.clear();
      saveDoneSet(state.done);
      render();
    }
  });

  render();
})();
