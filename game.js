/* ============================================================================
 * BIO PULSE — Interactive Game Engine (5 Modes + Spaced-Repetition Weak Spots)
 * ============================================================================ */
(function () {
  const { TOPICS, ARENA_QUESTIONS, BLUEPRINTS, SEQUENCES, MICRO_LAB, BOSS_TRAPS } = window.BIO_DATA;
  const STORE_KEY = "biopulse_f3t1_v1";

  // -------------------- State & Persistence --------------------
  let state = loadState();
  let soundOn = true;
  let lesMisOn = true;
  let audioCtx = null;

  function defaultState() {
    return {
      xp: 0,
      streak: 0,
      bestStreak: 0,
      masteredIds: [], // question / target / seq / boss IDs answered right
      weakIds: []      // arena question IDs currently missed
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {}
    renderHud();
    renderHubStats();
  }

  function addMastered(id) {
    if (!state.masteredIds.includes(id)) state.masteredIds.push(id);
    state.weakIds = state.weakIds.filter(w => w !== id);
  }

  function markWeak(id) {
    if (!state.weakIds.includes(id)) state.weakIds.push(id);
  }

  function awardXp(pts) {
    state.xp += pts;
    state.streak += 1;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;
    saveState();
  }

  function breakStreak() {
    state.streak = 0;
    saveState();
  }

  // -------------------- Synthesized Sound Effects --------------------
  function playTone(type) {
    if (!soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === "good") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.12);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.23);
      } else if (type === "bad") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.linearRampToValueAtTime(145, now + 0.18);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.23);
      } else if (type === "win") {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const o = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          o.type = "triangle";
          o.frequency.value = freq;
          o.connect(g);
          g.connect(audioCtx.destination);
          g.gain.setValueAtTime(0.11, now + i * 0.08);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.25);
          o.start(now + i * 0.08);
          o.stop(now + i * 0.08 + 0.26);
        });
      }
    } catch {}
  }

  // -------------------- Helpers --------------------
  const $ = id => document.getElementById(id);
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    $(screenId).classList.add("active");
    $("btnHome").style.display = screenId === "screenHub" ? "none" : "inline-block";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function formatExplain(explain, lesmis) {
    let html = explain;
    if (lesMisOn && lesmis) {
      html += `<span class="lesmis-cue">★ Memory Cue: ${lesmis}</span>`;
    }
    return html;
  }

  // -------------------- HUD & Hub Rendering --------------------
  function renderHud() {
    $("hudXp").textContent = state.xp;
    $("hudStreak").textContent = state.streak;
    $("hudWeak").textContent = state.weakIds.length;
    $("weakBtnCount").textContent = state.weakIds.length;
    $("btnWeakPractice").disabled = state.weakIds.length === 0;
  }

  function renderHubStats() {
    // Calculate mastery across all 44 arena questions + 12 boss traps = 56 core items
    const allIds = [...ARENA_QUESTIONS.map(q => q.id), ...BOSS_TRAPS.map(b => b.id)];
    const done = allIds.filter(id => state.masteredIds.includes(id)).length;
    const pct = Math.round((done / allIds.length) * 100);
    $("masteryPct").textContent = pct + "%";
    const circ = 314.16;
    $("masteryArc").style.strokeDashoffset = (circ * (1 - pct / 100)).toFixed(2);

    const barsHost = $("topicBars");
    barsHost.innerHTML = Object.entries(TOPICS).map(([key, info]) => {
      const tIds = [
        ...ARENA_QUESTIONS.filter(q => q.topic === key).map(q => q.id),
        ...BOSS_TRAPS.filter(b => b.topic === key).map(b => b.id)
      ];
      const tDone = tIds.filter(id => state.masteredIds.includes(id)).length;
      const tPct = tIds.length ? Math.round((tDone / tIds.length) * 100) : 0;
      return `
        <div class="tbar-row">
          <span>${info.short}</span>
          <div class="tbar-track"><div class="tbar-fill" style="width:${tPct}%"></div></div>
          <strong>${tPct}%</strong>
        </div>`;
    }).join("");
  }

  // -------------------- Summary Screen --------------------
  let lastReplayFn = () => showScreen("screenHub");

  function showSummary({ icon, title, sub, correct, total, xpEarned, replayFn }) {
    lastReplayFn = replayFn;
    $("summaryIcon").textContent = icon;
    $("summaryTitle").textContent = title;
    $("summarySub").textContent = sub;
    $("sumScore").textContent = `${correct} / ${total}`;
    $("sumAcc").textContent = total ? `${Math.round((correct / total) * 100)}%` : "100%";
    $("sumXp").textContent = `+${xpEarned}`;

    const weakNote = $("summaryWeakNote");
    if (state.weakIds.length > 0) {
      weakNote.style.display = "block";
      weakNote.innerHTML = `<strong>Spaced-Repetition Tip:</strong> You have <strong>${state.weakIds.length}</strong> weak-spot question(s) queued. Drilling them right now locks them into long-term memory!`;
      $("btnSummaryWeak").style.display = "inline-block";
    } else {
      weakNote.style.display = "none";
      $("btnSummaryWeak").style.display = "none";
    }
    playTone("win");
    showScreen("screenSummary");
  }

  // ============================================================================
  // MODE 1: RAPID-FIRE RECALL ARENA (with Spaced-Repetition Re-Queue!)
  // ============================================================================
  let arena = { topic: "all", weakOnly: false, queue: [], idx: 0, correct: 0, totalInitial: 0, xpEarned: 0, combo: 1, answered: false };

  function startArena(topic = "all", weakOnly = false) {
    let pool = weakOnly
      ? ARENA_QUESTIONS.filter(q => state.weakIds.includes(q.id))
      : (topic === "all" ? ARENA_QUESTIONS : ARENA_QUESTIONS.filter(q => q.topic === topic));

    if (pool.length === 0) {
      pool = ARENA_QUESTIONS;
      weakOnly = false;
    }

    const roundSize = weakOnly ? pool.length : Math.min(12, pool.length);
    // Prioritize unmastered/weak questions first!
    const prioritized = [
      ...shuffle(pool.filter(q => state.weakIds.includes(q.id))),
      ...shuffle(pool.filter(q => !state.weakIds.includes(q.id) && !state.masteredIds.includes(q.id))),
      ...shuffle(pool.filter(q => state.masteredIds.includes(q.id)))
    ].slice(0, roundSize).map(q => ({ ...q, isRetry: false }));

    arena = {
      topic,
      weakOnly,
      queue: prioritized,
      idx: 0,
      correct: 0,
      totalInitial: prioritized.length,
      xpEarned: 0,
      combo: 1,
      answered: false
    };

    $("arenaModeTag").textContent = weakOnly ? "WEAK-SPOT DRILL · SPACED REPETITION" : "RECALL ARENA · SPACED REPETITION";
    $("arenaTitle").textContent = weakOnly ? "Drill Your Missed Questions" : (topic === "all" ? "All Topics Recall Arena" : TOPICS[topic].name);
    document.querySelectorAll("#arenaFilters .filter-btn").forEach(b => {
      b.classList.toggle("active", !weakOnly && b.dataset.topic === topic);
    });

    showScreen("screenArena");
    renderArenaQuestion();
  }

  function renderArenaQuestion() {
    if (arena.idx >= arena.queue.length) {
      showSummary({
        icon: arena.correct >= arena.totalInitial * 0.8 ? "🏆" : "📘",
        title: arena.weakOnly ? "Weak-Spot Drill Complete!" : "Recall Arena Complete!",
        sub: "Every missed question was re-queued so your brain practiced active retrieval.",
        correct: arena.correct,
        total: arena.queue.length,
        xpEarned: arena.xpEarned,
        replayFn: () => startArena(arena.topic, arena.weakOnly)
      });
      return;
    }

    arena.answered = false;
    const q = arena.queue[arena.idx];
    const pct = Math.round((arena.idx / arena.queue.length) * 100);
    $("arenaProgress").style.width = pct + "%";
    $("arenaCounter").textContent = `Question ${arena.idx + 1} / ${arena.queue.length}`;
    $("arenaCombo").textContent = `Combo ${arena.combo}x`;
    const extra = arena.queue.length - arena.totalInitial;
    $("arenaQueueNote").textContent = extra > 0 ? `+${extra} missed re-queued for memory` : "";

    $("arenaQTopic").textContent = TOPICS[q.topic].name;
    $("arenaRetryPill").style.display = q.isRetry ? "inline-block" : "none";
    $("arenaPrompt").textContent = q.prompt;
    $("arenaFeedback").style.display = "none";
    $("btnArenaNext").style.display = "none";

    // Shuffle choice order cleanly while tracking original index
    const indexedChoices = shuffle(q.choices.map((text, origIdx) => ({ text, origIdx })));
    const letters = ["A", "B", "C", "D"];
    const host = $("arenaChoices");
    host.innerHTML = "";

    indexedChoices.forEach((item, pos) => {
      const btn = document.createElement("button");
      btn.className = "choice-btn";
      btn.dataset.correct = item.origIdx === q.answer ? "1" : "0";
      btn.innerHTML = `<span class="choice-key">${letters[pos]}</span><span>${item.text}</span>`;
      btn.addEventListener("click", () => handleArenaAnswer(btn, item.origIdx === q.answer, q));
      host.appendChild(btn);
    });
  }

  function handleArenaAnswer(clickedBtn, isCorrect, q) {
    if (arena.answered) return;
    arena.answered = true;

    document.querySelectorAll("#arenaChoices .choice-btn").forEach(btn => {
      btn.disabled = true;
      if (btn.dataset.correct === "1") btn.classList.add("correct");
    });

    const fb = $("arenaFeedback");
    fb.style.display = "block";

    if (isCorrect) {
      arena.correct++;
      const gain = 15 * arena.combo;
      arena.xpEarned += gain;
      arena.combo = Math.min(4, arena.combo + 1);
      addMastered(q.id);
      awardXp(gain);
      playTone("good");
      fb.className = "feedback-box good";
      fb.innerHTML = `<strong>&#10003; Spot on! (+${gain} XP)</strong><br>${formatExplain(q.explain, q.lesmis)}`;
    } else {
      clickedBtn.classList.add("wrong");
      arena.combo = 1;
      markWeak(q.id);
      breakStreak();
      playTone("bad");
      // Spaced repetition: re-insert 2–3 slots ahead (max 1 retry per round per question)
      if (!q.isRetry) {
        const insertAt = Math.min(arena.queue.length, arena.idx + 3);
        arena.queue.splice(insertAt, 0, { ...q, isRetry: true });
      }
      fb.className = "feedback-box bad";
      fb.innerHTML = `<strong>&#10007; Not quite — re-queued for active recall!</strong><br>${formatExplain(q.explain, q.lesmis)}`;
    }

    $("arenaCombo").textContent = `Combo ${arena.combo}x`;
    $("btnArenaNext").style.display = "inline-block";
  }

  // ============================================================================
  // MODE 2: INTERACTIVE LAB BLUEPRINTS (Clickable SVGs)
  // ============================================================================
  let diag = { bpKey: "microscope", queue: [], idx: 0, clicks: 0, hits: 0, xpEarned: 0, found: [] };

  function startDiagram(bpKey = "microscope") {
    const bp = BLUEPRINTS[bpKey];
    diag = {
      bpKey,
      queue: shuffle(bp.targets),
      idx: 0,
      clicks: 0,
      hits: 0,
      xpEarned: 0,
      found: []
    };

    document.querySelectorAll("#diagramTabs .filter-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.bp === bpKey);
    });

    const host = $("diagramSvgHost");
    host.innerHTML = `<svg viewBox="${bp.viewBox}" id="activeBpSvg">${bp.svg}</svg>`;
    $("diagramFoundList").innerHTML = "";
    $("diagramFeedback").style.display = "none";

    host.querySelectorAll(".bp-hotspot").forEach(el => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        handleBlueprintClick(el.dataset.id, el);
      });
    });

    showScreen("screenDiagram");
    updateDiagramPrompt();
  }

  function updateDiagramPrompt() {
    const total = diag.queue.length;
    $("diagramScore").textContent = `${diag.hits} / ${total}`;
    $("diagramAcc").textContent = diag.clicks ? `${Math.round((diag.hits / diag.clicks) * 100)}%` : "100%";

    if (diag.idx >= total) {
      showSummary({
        icon: "🔬",
        title: `${BLUEPRINTS[diag.bpKey].title} Mastered!`,
        sub: "Visual-spatial active recall locks diagram labels straight into exam memory.",
        correct: diag.hits,
        total: diag.clicks,
        xpEarned: diag.xpEarned,
        replayFn: () => startDiagram(diag.bpKey)
      });
      return;
    }

    const t = diag.queue[diag.idx];
    const byFunc = $("chkDiagramFunctionMode").checked;
    $("diagramTargetText").textContent = byFunc ? t.func : t.name;
    $("diagramTargetHint").textContent = byFunc ? `Hint: ${t.hint}` : `Function: ${t.func}`;
  }

  function handleBlueprintClick(clickedId, el) {
    if (diag.idx >= diag.queue.length) return;
    const target = diag.queue[diag.idx];
    diag.clicks++;

    const fb = $("diagramFeedback");
    fb.style.display = "block";

    if (clickedId === target.id) {
      diag.hits++;
      diag.xpEarned += 20;
      awardXp(20);
      addMastered(`${diag.bpKey}_${target.id}`);
      playTone("good");
      el.classList.add("hit");
      setTimeout(() => el.classList.remove("hit"), 600);

      const li = document.createElement("li");
      li.textContent = `✓ ${target.name}`;
      $("diagramFoundList").prepend(li);

      fb.className = "feedback-box good";
      fb.innerHTML = `<strong>&#10003; ${target.name}! (+20 XP)</strong> — ${target.func}`;
      diag.idx++;
    } else {
      breakStreak();
      playTone("bad");
      el.classList.add("miss");
      setTimeout(() => el.classList.remove("miss"), 500);
      const clickedObj = BLUEPRINTS[diag.bpKey].targets.find(t => t.id === clickedId);
      fb.className = "feedback-box bad";
      fb.innerHTML = `<strong>&#10007; You clicked: ${clickedObj ? clickedObj.name : clickedId}.</strong> Try again! <em>Hint: ${target.hint}</em>`;
    }

    updateDiagramPrompt();
  }

  // ============================================================================
  // MODE 3: SEQUENCE & PATHWAY BUILDER
  // ============================================================================
  let seq = { currentIdx: 0, placed: [], pool: [] };

  function initSequenceTabs() {
    const host = $("seqTabs");
    host.innerHTML = "";
    SEQUENCES.forEach((s, i) => {
      const btn = document.createElement("button");
      btn.className = "filter-btn" + (i === 0 ? " active" : "");
      btn.textContent = s.tab;
      btn.addEventListener("click", () => startSequence(i));
      host.appendChild(btn);
    });
  }

  function startSequence(idx = 0) {
    seq.currentIdx = idx;
    const item = SEQUENCES[idx];
    seq.placed = [];
    seq.pool = shuffle(item.steps.map((text, origIdx) => ({ text, origIdx })));

    document.querySelectorAll("#seqTabs .filter-btn").forEach((b, i) => {
      b.classList.toggle("active", i === idx);
    });

    $("seqTitle").textContent = item.title;
    $("seqDesc").textContent = item.desc;
    $("seqFeedback").style.display = "none";
    showScreen("screenSequence");
    renderSequenceBoard();
  }

  function renderSequenceBoard(checked = false) {
    const slots = $("seqSlots");
    const pool = $("seqPool");
    slots.innerHTML = "";
    pool.innerHTML = "";

    if (seq.placed.length === 0) {
      slots.innerHTML = `<span style="color:var(--text-muted);font-size:0.84rem;">Click steps below in exact order to build the chain...</span>`;
    } else {
      seq.placed.forEach((step, pos) => {
        if (pos > 0) {
          const arr = document.createElement("span");
          arr.className = "seq-arrow";
          arr.textContent = "→";
          slots.appendChild(arr);
        }
        const chip = document.createElement("button");
        let cls = "seq-chip placed";
        if (checked) cls += (step.origIdx === pos ? " ok" : " err");
        chip.className = cls;
        chip.innerHTML = `<span class="seq-num">${pos + 1}</span><span>${step.text}</span>`;
        chip.addEventListener("click", () => {
          seq.placed.splice(pos, 1);
          seq.pool.push(step);
          $("seqFeedback").style.display = "none";
          renderSequenceBoard(false);
        });
        slots.appendChild(chip);
      });
    }

    seq.pool.forEach((step, pos) => {
      const chip = document.createElement("button");
      chip.className = "seq-chip";
      chip.textContent = step.text;
      chip.addEventListener("click", () => {
        seq.pool.splice(pos, 1);
        seq.placed.push(step);
        $("seqFeedback").style.display = "none";
        renderSequenceBoard(false);
      });
      pool.appendChild(chip);
    });
  }

  function checkSequence() {
    const item = SEQUENCES[seq.currentIdx];
    const fb = $("seqFeedback");
    fb.style.display = "block";

    if (seq.placed.length < item.steps.length) {
      fb.className = "feedback-box info";
      fb.innerHTML = `<strong>Place all ${item.steps.length} steps first!</strong> (${seq.placed.length} placed so far.)`;
      return;
    }

    const allCorrect = seq.placed.every((step, pos) => step.origIdx === pos);
    renderSequenceBoard(true);

    if (allCorrect) {
      awardXp(40);
      addMastered(item.id);
      playTone("win");
      fb.className = "feedback-box good";
      fb.innerHTML = `<strong>&#10003; Perfect Biological Sequence! (+40 XP)</strong><br>${formatExplain("Every step is in exact exam order. Try another sequence tab above!", item.lesmis)}`;
    } else {
      breakStreak();
      playTone("bad");
      const wrongPositions = seq.placed
        .map((s, i) => (s.origIdx === i ? null : `#${i + 1}`))
        .filter(Boolean)
        .join(", ");
      fb.className = "feedback-box bad";
      fb.innerHTML = `<strong>&#10007; Not quite right at step(s): ${wrongPositions}.</strong> Red chips are out of order — click them to pop them back and reorder!`;
    }
  }

  // ============================================================================
  // MODE 4: MICROSCOPE VIEWPORT LAB (Slide Centring + 180° Inversion + Mag Math)
  // ============================================================================
  let micro = { sub: "slide", queue: [], idx: 0, score: 0, answered: false };

  function startMicroLab(sub = "slide") {
    micro = { sub, queue: shuffle(MICRO_LAB[sub]), idx: 0, score: 0, answered: false };
    document.querySelectorAll("#microTabs .filter-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.sub === sub);
    });
    showScreen("screenMicroscope");
    renderMicroRound();
  }

  function renderMicroRound() {
    if (micro.idx >= micro.queue.length) {
      showSummary({
        icon: "🎯",
        title: "Microscope Lab Complete!",
        sub: "You nailed image inversion, slide-movement physics, and magnification math.",
        correct: micro.score,
        total: micro.queue.length,
        xpEarned: micro.score * 20,
        replayFn: () => startMicroLab(micro.sub)
      });
      return;
    }

    micro.answered = false;
    const item = micro.queue[micro.idx];
    const vp = $("microViewport");
    const area = $("microInteractiveArea");
    $("microFeedback").style.display = "none";
    $("btnMicroNext").style.display = "none";
    $("microScoreTag").textContent = `Score: ${micro.score} / ${micro.queue.length}`;
    $("microPrompt").textContent = item.prompt;
    area.innerHTML = "";

    if (micro.sub === "slide") {
      $("microTag").textContent = "SLIDE CENTRING · INVERTED OPTICS";
      $("microCaption").textContent = "Target Cell Y inside Eyepiece (100×)";
      vp.innerHTML = `<div class="cell-dot" id="simCellY" style="left:${item.x}%;top:${item.y}%;">Y</div>`;

      const dirs = [
        { id: "up-left", label: "↖ Up-Left" },
        { id: "up", label: "↑ Up" },
        { id: "up-right", label: "↗ Up-Right" },
        { id: "left", label: "← Left" },
        { id: "center", label: "SLIDE", disabled: true },
        { id: "right", label: "→ Right" },
        { id: "down-left", label: "↙ Down-Left" },
        { id: "down", label: "↓ Down" },
        { id: "down-right", label: "↘ Down-Right" }
      ];
      const grid = document.createElement("div");
      grid.className = "dpad-grid";
      dirs.forEach(d => {
        const b = document.createElement("button");
        b.className = "dpad-btn";
        b.textContent = d.label;
        if (d.disabled) {
          b.disabled = true;
          b.style.opacity = "0.45";
        } else {
          b.addEventListener("click", () => {
            if (micro.answered) return;
            micro.answered = true;
            grid.querySelectorAll("button").forEach(x => x.disabled = true);
            const ok = d.id === item.correctDir;
            const fb = $("microFeedback");
            fb.style.display = "block";
            if (ok) {
              b.classList.add("correct");
              micro.score++;
              awardXp(20);
              playTone("good");
              // Animate Cell Y gliding into exact centre!
              const dot = $("simCellY");
              if (dot) { dot.style.left = "50%"; dot.style.top = "50%"; }
              fb.className = "feedback-box good";
              fb.innerHTML = `<strong>&#10003; Centred! (+20 XP)</strong><br>${item.explain}`;
            } else {
              b.classList.add("wrong");
              breakStreak();
              playTone("bad");
              fb.className = "feedback-box bad";
              fb.innerHTML = `<strong>&#10007; Correct slide move: ${item.correctDir.toUpperCase()}!</strong><br>${item.explain}`;
            }
            $("btnMicroNext").style.display = "inline-block";
          });
        }
        grid.appendChild(b);
      });
      area.appendChild(grid);
    } else if (micro.sub === "invert") {
      $("microTag").textContent = "180° IMAGE INVERSION";
      $("microCaption").textContent = `Object placed UPRIGHT on slide: "${item.label}"`;
      vp.innerHTML = `<svg viewBox="0 0 240 240" width="220" height="220">${item.renderSvg}</svg>`;

      const opts = shuffle(item.options);
      const grid = document.createElement("div");
      grid.className = "choices-grid";
      opts.forEach(opt => {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        btn.style.flexDirection = "column";
        btn.style.alignItems = "center";
        btn.dataset.correct = opt.correct ? "1" : "0";
        btn.innerHTML = `
          <svg viewBox="0 0 240 240" width="96" height="96" style="background:#F4F9FF;border-radius:10px;border:1px solid #9AC4F8;">
            <g style="transform-origin:120px 120px; transform:${opt.transform};">${item.renderSvg}</g>
          </svg>
          <span style="font-size:0.78rem;text-align:center;">${opt.desc}</span>`;
        btn.addEventListener("click", () => {
          if (micro.answered) return;
          micro.answered = true;
          grid.querySelectorAll("button").forEach(x => {
            x.disabled = true;
            if (x.dataset.correct === "1") x.classList.add("correct");
          });
          const fb = $("microFeedback");
          fb.style.display = "block";
          if (opt.correct) {
            micro.score++;
            awardXp(20);
            playTone("good");
            fb.className = "feedback-box good";
            fb.innerHTML = `<strong>&#10003; Exact 180° Inverted Image! (+20 XP)</strong><br>${item.explain}`;
          } else {
            btn.classList.add("wrong");
            breakStreak();
            playTone("bad");
            fb.className = "feedback-box bad";
            fb.innerHTML = `<strong>&#10007; Remember: BOTH upside down AND laterally inverted!</strong><br>${item.explain}`;
          }
          $("btnMicroNext").style.display = "inline-block";
        });
        grid.appendChild(btn);
      });
      area.appendChild(grid);
    } else {
      $("microTag").textContent = "MAGNIFICATION SPEED MATH";
      $("microCaption").textContent = "Total Magnification = Eyepiece × Objective";
      vp.innerHTML = `
        <div style="text-align:center;color:#0D254F;z-index:2;background:rgba(255,255,255,0.88);padding:14px 18px;border-radius:12px;border:2px solid #1D57B0;">
          <div style="font-size:0.76rem;font-weight:800;color:#4A607D;">EYEPIECE</div>
          <div style="font-size:1.55rem;font-weight:900;color:#1D57B0;">${item.eye}</div>
          <div style="font-size:0.95rem;font-weight:900;margin:2px 0;">×</div>
          <div style="font-size:0.76rem;font-weight:800;color:#4A607D;">OBJECTIVE</div>
          <div style="font-size:1.55rem;font-weight:900;color:#0D254F;">${item.obj}</div>
        </div>`;

      const grid = document.createElement("div");
      grid.className = "choices-grid";
      const letters = ["A", "B", "C", "D"];
      item.choices.forEach((txt, idx) => {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        btn.dataset.correct = idx === item.answer ? "1" : "0";
        btn.innerHTML = `<span class="choice-key">${letters[idx]}</span><span>${txt}</span>`;
        btn.addEventListener("click", () => {
          if (micro.answered) return;
          micro.answered = true;
          grid.querySelectorAll("button").forEach(x => {
            x.disabled = true;
            if (x.dataset.correct === "1") x.classList.add("correct");
          });
          const fb = $("microFeedback");
          fb.style.display = "block";
          if (idx === item.answer) {
            micro.score++;
            awardXp(20);
            playTone("good");
            fb.className = "feedback-box good";
            fb.innerHTML = `<strong>&#10003; Correct! (+20 XP)</strong><br>${item.explain}`;
          } else {
            btn.classList.add("wrong");
            breakStreak();
            playTone("bad");
            fb.className = "feedback-box bad";
            fb.innerHTML = `<strong>&#10007; Check the formula!</strong><br>${item.explain}`;
          }
          $("btnMicroNext").style.display = "inline-block";
        });
        grid.appendChild(btn);
      });
      area.appendChild(grid);
    }
  }

  // ============================================================================
  // MODE 5: RED-PEN BOSS RUSH (12 Real Exam Traps)
  // ============================================================================
  let boss = { queue: [], idx: 0, shields: 3, correct: 0, xpEarned: 0, answered: false };

  function startBoss() {
    boss = { queue: shuffle(BOSS_TRAPS), idx: 0, shields: 3, correct: 0, xpEarned: 0, answered: false };
    showScreen("screenBoss");
    renderBossShields();
    renderBossStep();
  }

  function renderBossShields() {
    $("bossShields").innerHTML = [1, 2, 3]
      .map(n => `<span class="shield${n > boss.shields ? " lost" : ""}">🛡️</span>`)
      .join("");
  }

  function renderBossStep() {
    if (boss.shields <= 0) {
      showSummary({
        icon: "💥",
        title: "Shields Breached!",
        sub: "You caught real exam traps before exam day — jump back in to clear all 12!",
        correct: boss.correct,
        total: boss.idx,
        xpEarned: boss.xpEarned,
        replayFn: startBoss
      });
      return;
    }

    if (boss.idx >= boss.queue.length) {
      showSummary({
        icon: "👑",
        title: "ALL 12 RED-PEN TRAPS DEFEATED!",
        sub: "You now spot every single teacher red-pen trap from your graded Term 1 papers!",
        correct: boss.correct,
        total: boss.queue.length,
        xpEarned: boss.xpEarned,
        replayFn: startBoss
      });
      return;
    }

    boss.answered = false;
    const item = boss.queue[boss.idx];
    $("bossProgress").style.width = `${Math.round((boss.idx / boss.queue.length) * 100)}%`;
    $("bossCounter").textContent = `TRAP ${boss.idx + 1} / ${boss.queue.length} · ${TOPICS[item.topic].short}`;
    $("bossExamQ").textContent = item.examQ;
    $("bossStudentAns").textContent = item.studentAns;
    $("bossFeedback").style.display = "none";
    $("btnBossNext").style.display = "none";
    $("btnBossRetry").style.display = "none";

    const host = $("bossChoices");
    host.innerHTML = "";
    const letters = ["A", "B", "C", "D"];
    shuffle(item.choices.map((text, origIdx) => ({ text, origIdx }))).forEach((ch, pos) => {
      const btn = document.createElement("button");
      btn.className = "choice-btn";
      btn.dataset.correct = ch.origIdx === item.answer ? "1" : "0";
      btn.innerHTML = `<span class="choice-key">${letters[pos]}</span><span>${ch.text}</span>`;
      btn.addEventListener("click", () => handleBossAnswer(btn, ch.origIdx === item.answer, item));
      host.appendChild(btn);
    });
  }

  function handleBossAnswer(clickedBtn, isCorrect, item) {
    if (boss.answered) return;
    boss.answered = true;

    document.querySelectorAll("#bossChoices .choice-btn").forEach(b => {
      b.disabled = true;
      if (b.dataset.correct === "1") b.classList.add("correct");
    });

    const fb = $("bossFeedback");
    fb.style.display = "block";

    if (isCorrect) {
      boss.correct++;
      boss.xpEarned += 30;
      addMastered(item.id);
      awardXp(30);
      playTone("good");
      fb.className = "feedback-box good";
      fb.innerHTML = `<strong>&#10003; Trap Defused! (+30 XP)</strong><br>${item.explain}`;
    } else {
      clickedBtn.classList.add("wrong");
      boss.shields--;
      renderBossShields();
      breakStreak();
      playTone("bad");
      fb.className = "feedback-box bad";
      fb.innerHTML = `<strong>&#10007; Shield Hit! (−1 🛡️)</strong><br>${item.explain}`;
    }

    $("btnBossNext").style.display = "inline-block";
  }

  // ============================================================================
  // EVENT WIRING & KEYBOARD SHORTCUTS
  // ============================================================================
  function wireEvents() {
    $("btnHome").addEventListener("click", () => showScreen("screenHub"));
    $("btnHomeLogo").addEventListener("click", () => showScreen("screenHub"));
    $("btnQuickPlay").addEventListener("click", () => startArena("all", false));
    $("btnWeakPractice").addEventListener("click", () => startArena("all", true));
    $("btnOpenWeak").addEventListener("click", () => {
      if (state.weakIds.length > 0) startArena("all", true);
    });
    $("btnResetProgress").addEventListener("click", () => {
      if (confirm("Reset all XP, Mastery %, and Weak Spots?")) {
        state = defaultState();
        saveState();
      }
    });

    $("btnSound").addEventListener("click", () => {
      soundOn = !soundOn;
      $("btnSound").textContent = soundOn ? "SFX: ON" : "SFX: OFF";
      $("btnSound").classList.toggle("off", !soundOn);
    });

    $("btnLesMis").addEventListener("click", () => {
      lesMisOn = !lesMisOn;
      $("btnLesMis").textContent = lesMisOn ? "LM: ON" : "LM: OFF";
      $("btnLesMis").classList.toggle("off", !lesMisOn);
    });

    // Hub mode cards
    document.querySelectorAll(".mode-card").forEach(card => {
      card.addEventListener("click", () => {
        const mode = card.dataset.mode;
        if (mode === "arena") startArena("all", false);
        else if (mode === "diagram") startDiagram("microscope");
        else if (mode === "sequence") startSequence(0);
        else if (mode === "microscope") startMicroLab("slide");
        else if (mode === "boss") startBoss();
      });
    });

    // Arena controls
    document.querySelectorAll("#arenaFilters .filter-btn").forEach(btn => {
      btn.addEventListener("click", () => startArena(btn.dataset.topic, false));
    });
    $("btnArenaNext").addEventListener("click", () => {
      arena.idx++;
      renderArenaQuestion();
    });

    // Diagram controls
    document.querySelectorAll("#diagramTabs .filter-btn").forEach(btn => {
      btn.addEventListener("click", () => startDiagram(btn.dataset.bp));
    });
    $("btnDiagramRestart").addEventListener("click", () => startDiagram(diag.bpKey));
    $("chkDiagramFunctionMode").addEventListener("change", () => updateDiagramPrompt());

    // Sequence controls
    $("btnSeqClear").addEventListener("click", () => startSequence(seq.currentIdx));
    $("btnSeqCheck").addEventListener("click", checkSequence);

    // Microscope simulator controls
    document.querySelectorAll("#microTabs .filter-btn").forEach(btn => {
      btn.addEventListener("click", () => startMicroLab(btn.dataset.sub));
    });
    $("btnMicroNext").addEventListener("click", () => {
      micro.idx++;
      renderMicroRound();
    });

    // Boss controls
    $("btnBossNext").addEventListener("click", () => {
      boss.idx++;
      renderBossStep();
    });

    // Summary controls
    $("btnSummaryAgain").addEventListener("click", () => lastReplayFn());
    $("btnSummaryWeak").addEventListener("click", () => startArena("all", true));
    $("btnSummaryHub").addEventListener("click", () => showScreen("screenHub"));

    // Keyboard shortcuts (1-4 for MC, Enter for Next)
    document.addEventListener("keydown", (e) => {
      if ($("screenArena").classList.contains("active")) {
        if (["1", "2", "3", "4"].includes(e.key)) {
          const btn = document.querySelectorAll("#arenaChoices .choice-btn")[Number(e.key) - 1];
          if (btn && !btn.disabled) btn.click();
        } else if (e.key === "Enter" && $("btnArenaNext").style.display !== "none") {
          $("btnArenaNext").click();
        }
      } else if ($("screenBoss").classList.contains("active")) {
        if (["1", "2", "3", "4"].includes(e.key)) {
          const btn = document.querySelectorAll("#bossChoices .choice-btn")[Number(e.key) - 1];
          if (btn && !btn.disabled) btn.click();
        } else if (e.key === "Enter" && $("btnBossNext").style.display !== "none") {
          $("btnBossNext").click();
        }
      }
    });
  }

  // Boot
  initSequenceTabs();
  wireEvents();
  renderHud();
  renderHubStats();
})();
