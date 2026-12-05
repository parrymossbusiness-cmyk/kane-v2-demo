// Fábrica de componentes de interfaz del sistema de diseño de Coach Kane (edición en español)
const KaneUI = {
  // Stat Block Strips
  stats(items) {
    return `
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
        ${items.map(st => `
          <div class="bg-black border border-kaneBorder rounded-2xl p-4 text-center shadow-lg">
            <span class="text-2xl sm:text-3xl font-black text-kaneOrange tracking-tight">${st.val}</span>
            <p class="text-[11px] text-gray-400 mt-1.5 leading-snug font-medium">${st.label}</p>
          </div>
        `).join('')}
      </div>
    `;
  },

  // Pullquote / Note Cards
  coachNote(quote, title = "NOTA DE COACH KANE") {
    return `
      <div class="my-6 rounded-2xl bg-kaneCard border-l-4 border-l-kaneOrange border-y border-r border-kaneBorder p-5 sm:p-6 shadow-md">
        <span class="text-[10px] font-black tracking-widest uppercase text-kaneOrange block">${title}</span>
        <p class="text-sm sm:text-base text-gray-200 italic mt-2 leading-relaxed">"${quote}"</p>
      </div>
    `;
  },

  // Decision Tables
  decisionTable(rows) {
    return `
      <div class="my-6 overflow-hidden rounded-2xl border border-kaneBorder bg-kaneCard shadow-lg">
        <table class="w-full text-left text-xs border-collapse">
          <thead>
            <tr class="border-b border-kaneBorder bg-kaneDark/80">
              <th class="p-3.5 sm:p-4 text-kaneOrange font-black uppercase tracking-wider w-1/2">SI</th>
              <th class="p-3.5 sm:p-4 text-white font-black uppercase tracking-wider w-1/2">ENTONCES</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-kaneBorder">
            ${rows.map(r => `
              <tr class="hover:bg-white/[0.02] transition">
                <td class="p-3.5 sm:p-4 text-gray-300 align-top leading-relaxed font-medium">${r.if}</td>
                <td class="p-3.5 sm:p-4 text-gray-200 align-top leading-relaxed bg-black/20">${r.then}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  },

  // "Tonight's Action" & Dual-Column Journal
  tonightBox(dayKey, actionText, audioTrack = null) {
    return `
      <div class="my-8 rounded-2xl bg-kaneCard border border-kaneBorder p-5 sm:p-7 shadow-xl space-y-6">
        <div class="border-b border-kaneBorder pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span class="text-[10px] font-black uppercase tracking-widest text-kaneOrange">LA ACCIÓN DE ESTA NOCHE</span>
            <p class="text-xs sm:text-sm text-white font-bold mt-1">${actionText}</p>
          </div>
          ${audioTrack ? `
            <button onclick="KANE_APP.playVaultTrack('${audioTrack.tag}', '${audioTrack.title}', '${audioTrack.file}')" class="flex-shrink-0 flex items-center space-x-2 bg-kaneDark border border-kaneBorder hover:border-kaneOrange px-3.5 py-2 rounded-xl text-xs font-bold text-gray-200 transition">
              <svg class="w-4 h-4 text-kaneOrange" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"/></svg>
              <span>${audioTrack.tag} (60 s)</span>
            </button>
          ` : ''}
        </div>

        <div>
          <span class="text-[10px] font-black uppercase tracking-wider text-gray-400 block mb-2">Notas de esta noche</span>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-[11px] text-gray-400 mb-1">Qué hice y qué noté</label>
              <textarea id="notes_did_${dayKey}" rows="3" class="w-full bg-kaneDark border border-kaneBorder rounded-xl p-3 text-xs text-white focus:outline-none focus:border-kaneOrange" placeholder="Anota la conversación de esta noche..." onchange="KANE_APP.saveField('notes_did_${dayKey}', this.value)"></textarea>
            </div>
            <div>
              <label class="block text-[11px] text-gray-400 mb-1">Qué haré diferente mañana</label>
              <textarea id="notes_diff_${dayKey}" rows="3" class="w-full bg-kaneDark border border-kaneBorder rounded-xl p-3 text-xs text-white focus:outline-none focus:border-kaneOrange" placeholder="Anota los ajustes..." onchange="KANE_APP.saveField('notes_diff_${dayKey}', this.value)"></textarea>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};

// Main State & Navigation Engine
const KANE_APP = {
  activeIdx: 0,
  audioBaseUrl: "/audio/",
  // Cuando existan los audios en español, cambiar a "/audio/es/" (misma numeración).

  init() {
    this.renderTOC();
    this.loadChapter(0);
    this.bindKeyboardNav();
  },

  renderTOC() {
    const tocContainer = document.getElementById("toc-nav");
    if (!tocContainer) return;
    tocContainer.innerHTML = "";

    let currentSection = "";
    KANE_SYSTEM_DATA.forEach((item, idx) => {
      if (item.part !== currentSection) {
        currentSection = item.part;
        const sectionHeader = document.createElement("p");
        sectionHeader.className = "text-[10px] font-black uppercase tracking-widest text-gray-500 pt-3 pb-1 px-3";
        sectionHeader.innerText = currentSection;
        tocContainer.appendChild(sectionHeader);
      }

      const btn = document.createElement("button");
      btn.onclick = () => {
        this.loadChapter(idx);
        this.toggleDrawer(false);
      };
      btn.className = `w-full text-left px-3 py-2 rounded-xl transition flex items-center justify-between text-xs ${
        idx === this.activeIdx
          ? "bg-kaneOrange/15 text-kaneOrange font-bold border border-kaneOrange/30"
          : "text-gray-400 hover:text-white hover:bg-kaneCard"
      }`;
      btn.innerHTML = `
        <span class="truncate">${item.navTitle}</span>
        <span class="text-[10px] opacity-40">${item.dayNumber !== null && item.dayNumber !== undefined ? 'Día ' + item.dayNumber : ''}</span>
      `;
      tocContainer.appendChild(btn);
    });
  },

  loadChapter(idx) {
    this.activeIdx = idx;
    const chapter = KANE_SYSTEM_DATA[idx];
    const stage = document.getElementById("content-stage");
    if (!stage) return;

    stage.innerHTML = `
      <div class="border-b border-kaneBorder pb-6">
        <span class="text-xs font-black uppercase tracking-widest text-kaneOrange">${chapter.part}</span>
        <h1 class="text-2xl sm:text-3xl font-extrabold text-white mt-1 leading-tight">${chapter.pageHeading}</h1>
        <p class="text-sm text-gray-400 mt-2">${chapter.subtitle}</p>
      </div>
      <div class="pt-2">${chapter.contentHTML}</div>
    `;

    if (chapter.id === "day-10") this.renderKaneScorecard();
    if (chapter.id === "conversation-vault") this.renderVaultTracks();

    this.updateFooterNav();
    this.renderTOC();
    this.restoreSavedInputs();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  updateFooterNav() {
    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");
    const progText = document.getElementById("progress-indicator");
    const progBar = document.getElementById("progress-meter");

    prevBtn.disabled = this.activeIdx === 0;
    nextBtn.disabled = this.activeIdx === KANE_SYSTEM_DATA.length - 1;

    progText.innerText = `${this.activeIdx + 1} de ${KANE_SYSTEM_DATA.length}`;
    const pct = ((this.activeIdx + 1) / KANE_SYSTEM_DATA.length) * 100;
    progBar.style.width = pct + "%";
  },

  next() {
    if (this.activeIdx < KANE_SYSTEM_DATA.length - 1) this.loadChapter(this.activeIdx + 1);
  },

  prev() {
    if (this.activeIdx > 0) this.loadChapter(this.activeIdx - 1);
  },

  saveField(key, val) {
    localStorage.setItem("kane_" + key, val);
  },

  restoreSavedInputs() {
    const loveInput = document.getElementById("input_love_of_game");
    if (loveInput) {
      const val = localStorage.getItem("kane_love_of_game") || 8;
      loveInput.value = val;
      this.handleLoveSlider(val);
    }
  },

  handleLoveSlider(val) {
    const display = document.getElementById("display-love");
    const warning = document.getElementById("love-warning-banner");
    if (display) display.innerText = val;
    if (warning) {
      if (parseInt(val) < 7) warning.classList.remove("hidden");
      else warning.classList.add("hidden");
    }
    this.saveField("love_of_game", val);
  },

  evalDay4Audit() {
    const checks = document.querySelectorAll("[data-day4-check]:checked").length;
    const upsell = document.getElementById("day4-upsell");
    if (checks >= 3) upsell.classList.remove("hidden");
    else upsell.classList.add("hidden");
  },

  recalcBudget() {
    const fields = document.querySelectorAll("[data-budget-field]");
    let sum = 0;
    fields.forEach(f => sum += parseFloat(f.value) || 0);

    const sumDisplay = document.getElementById("budget-sum-display");
    if (sumDisplay) sumDisplay.innerText = "$" + sum.toLocaleString();

    const income = parseFloat(document.getElementById("input_household_income")?.value) || 0;
    const ratioBox = document.getElementById("ratio-box");
    const ratioDisplay = document.getElementById("budget-ratio-display");
    const overspendAlert = document.getElementById("budget-overspend-alert");

    if (income > 0) {
      ratioBox.classList.remove("hidden");
      const ratio = (sum / income) * 100;
      ratioDisplay.innerText = ratio.toFixed(1) + "%";
      if (ratio > 5) overspendAlert.classList.remove("hidden");
      else overspendAlert.classList.add("hidden");
    } else {
      ratioBox?.classList.add("hidden");
      overspendAlert?.classList.add("hidden");
    }
  },

  renderKaneScorecard() {
    const container = document.getElementById("kane-scorecard-list");
    if (!container) return;
    const questions = [
      "Calidad de la práctica: estructurada, enfocada en habilidades y con energía",
      "Comunicación del coach: proactiva sobre expectativas y roles",
      "Filosofía de minutos de juego: clara, justa y aplicada con constancia",
      "Atención individual: retroalimentación constructiva para los 10 o más jugadores",
      "Proporción práctica-partido: al menos 1.5 prácticas por partido",
      "Cultura de los padres: una banda que apoya, no hostil",
      "Transparencia financiera: el costo completo dicho por escrito desde el principio",
      "Retención de jugadores: alta tasa de jugadores que regresan temporada tras temporada",
      "Trayectoria del coach: una historia legítima en el basquetbol",
      "Experiencia del final de la banca: los padres de banca confirman mejora real"
    ];

    container.innerHTML = questions.map((q, i) => `
      <div class="p-3.5 rounded-xl bg-kaneCard border border-kaneBorder flex items-center justify-between text-xs">
        <span class="text-gray-300 pr-2">${i + 1}. ${q}</span>
        <select class="kane-score-select bg-kaneDark border border-kaneBorder text-white rounded-lg p-1.5 focus:border-kaneOrange" onchange="KANE_APP.calcKaneScore()">
          <option value="5">5 - Siempre</option>
          <option value="4">4 - Casi siempre</option>
          <option value="3" selected>3 - A veces</option>
          <option value="2">2 - Rara vez</option>
          <option value="1">1 - Nunca</option>
        </select>
      </div>
    `).join("");

    this.calcKaneScore();
  },

  calcKaneScore() {
    const selects = document.querySelectorAll(".kane-score-select");
    let total = 0;
    selects.forEach(s => total += parseInt(s.value));

    const display = document.getElementById("kane-score-total");
    const status = document.getElementById("kane-score-status");
    const upsell = document.getElementById("day10-audit-upsell");

    if (display) display.innerText = `${total} / 50`;

    if (total < 30) {
      if (status) status.innerText = "Estado: deficiencias serias en el programa";
      upsell?.classList.remove("hidden");
    } else {
      if (status) status.innerText = "Estado: el programa pasa el Estándar Kane";
      upsell?.classList.add("hidden");
    }
  },

  handleDecisionSelection(val) {
    const gameplanCard = document.getElementById("decision-gameplan-box");
    if (val === "adjust" || val === "change") {
      gameplanCard?.classList.remove("hidden");
    } else {
      gameplanCard?.classList.add("hidden");
    }
  },

  renderVaultTracks() {
    const container = document.getElementById("vault-tracks-container");
    if (!container) return;
    const tracks = [
      { id: "01", title: "Antes de hablar con el coach sobre los minutos", file: "audio-01.mp3" },
      { id: "02", title: "Antes de hablar con tu pareja sobre el presupuesto", file: "audio-02.mp3" },
      { id: "03", title: "Antes de confrontar una situación de daddy ball", file: "audio-03.mp3" },
      { id: "04", title: "Cuando tu hijo no quiere ir a la práctica", file: "audio-04.mp3" },
      { id: "05", title: "Cuando te venden exposición", file: "audio-05.mp3" },
      { id: "06", title: "Antes de gastar de más en torneos", file: "audio-06.mp3" },
      { id: "07", title: "Cuando tu hijo pregunta si es lo bastante bueno para la universidad", file: "audio-07.mp3" },
      { id: "08", title: "Cuando un coach presiona para jugar todo el año", file: "audio-08.mp3" },
      { id: "09", title: "Antes de evaluar un equipo nuevo de AAU", file: "audio-09.mp3" },
      { id: "10", title: "Cuando sientes que le estás fallando a tu hijo", file: "audio-10.mp3" }
    ];

    container.innerHTML = tracks.map(t => `
      <div class="p-4 rounded-xl bg-kaneCard border border-kaneBorder flex items-center justify-between">
        <div>
          <span class="text-[10px] text-kaneOrange font-black uppercase">Audio ${t.id}</span>
          <p class="text-xs font-bold text-white mt-0.5">${t.title}</p>
        </div>
        <button onclick="KANE_APP.playVaultTrack('Audio ${t.id}', '${t.title}', '${t.file}')" class="p-2 rounded-lg bg-kaneOrange text-white hover:bg-orange-600 transition">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"/></svg>
        </button>
      </div>
    `).join("");
  },

  playVaultTrack(tag, title, filename) {
      const player = document.getElementById("global-vault-player");
      const audio = document.getElementById("native-audio-element");
      document.getElementById("vault-track-tag").innerText = tag;
      document.getElementById("vault-track-title").innerText = title;
      audio.src = KANE_APP.audioBaseUrl + filename;
      audio.load();
      player.classList.remove("hidden");
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(err => console.warn("Playback deferred:", err));
      }
    },

  dismissAudio() {
    const player = document.getElementById("global-vault-player");
    const audio = document.getElementById("native-audio-element");
    audio.pause();
    player.classList.add("hidden");
  },

  toggleDrawer(force) {
    const drawer = document.getElementById("toc-sidebar");
    if (force === false) drawer.classList.add("-translate-x-full");
    else drawer.classList.toggle("-translate-x-full");
  },

  bindKeyboardNav() {
    document.addEventListener("keydown", (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      if (e.key === "ArrowRight") this.next();
      if (e.key === "ArrowLeft") this.prev();
    });
  }
};

window.addEventListener("DOMContentLoaded", () => KANE_APP.init());
