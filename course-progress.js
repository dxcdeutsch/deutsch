(function () {
  'use strict';

  const STORAGE_KEY = 'deutsch_completed_lessons_v1';
  const COLLAPSE_KEY = 'deutsch_archive_collapsed_v1';
  const DEFAULT_COMPLETED = [1, 3, 4, 6];

  const LESSONS = [
    { id: 1, file: 'index.html', shortTitle: 'Meetings & Vielredner', title: '1. Meetings & Vielredner', prefix: 'l1' },
    { id: 2, file: 'ki-produktivitaet.html', shortTitle: 'KI & Produktivität', title: '2. KI & Produktivität', prefix: 'l2' },
    { id: 3, file: 'nein-sagen.html', shortTitle: '»Nein« sagen im Job', title: '3. »Nein« sagen im Job', prefix: 'l3' },
    { id: 4, file: 'stretch-collaboration.html', shortTitle: 'Schwierige Kollegen', title: '4. Schwierige Kollegen', prefix: 'l4' },
    { id: 5, file: 'gefuehle-entscheidungen.html', shortTitle: 'Gefühle & Entscheidungen', title: '5. Gefühle & Entscheidungen', prefix: 'l5' },
    { id: 6, file: 'mittagsschlaf-powernap.html', shortTitle: 'Power Nap & Gehirn', title: '6. Power Nap & Gehirn', prefix: 'l6' },
    { id: 7, file: 'freundlichkeit-job.html', shortTitle: 'Freundlichkeit im Job', title: '7. Freundlichkeit im Job', prefix: 'l7' },
    { id: 8, file: 'bienen-honig.html', shortTitle: 'Bienen & Honig', title: '8. Bienen & Honig', prefix: 'l8' },
    { id: 9, file: 'der-mond.html', shortTitle: 'Faszination Mond', title: '9. Faszination Mond', prefix: 'l9' },
    { id: 10, file: 'kraken-kokosnuss.html', shortTitle: 'Kraken & Kokosnuss', title: '10. Kraken & Kokosnuss', prefix: 'l10' },
    { id: 11, file: 'spielende-tiere.html', shortTitle: 'Spielende Tiere', title: '11. Spielende Tiere', prefix: 'l11' },
    { id: 12, file: 'faszination-pilze.html', shortTitle: 'Faszination Pilze', title: '12. Faszination Pilze', prefix: 'l12' },
    { id: 13, file: 'schlaue-kraehen.html', shortTitle: 'Schlaue Krähen', title: '13. Schlaue Krähen', prefix: 'l13' },
    { id: 14, file: 'ameisen-pilzzuechter.html', shortTitle: 'Ameisen & Pilze', title: '14. Ameisen & Pilze', prefix: 'l14' },
    { id: 15, file: 'ameisen-superorganismus.html', shortTitle: 'Superorganismus Ameise', title: '15. Superorganismus Ameise', prefix: 'l15' },
    { id: 16, file: 'zugvoegel-magnetfeld.html', shortTitle: 'Zugvögel & Magnetfeld', title: '16. Zugvögel & Magnetfeld', prefix: 'l16' },
    { id: 17, file: 'zugvoegel-strahlung.html', shortTitle: 'Zugvögel & Strahlung', title: '17. Zugvögel & Strahlung', prefix: 'l17' },
    { id: 18, file: 'sprache-musik.html', shortTitle: 'Sprache & Musik', title: '18. Sprache & Musik', prefix: 'l18' },
    { id: 19, file: 'kaffee-gesund.html', shortTitle: 'Wie gesund ist Kaffee?', title: '19. Wie gesund ist Kaffee?', prefix: 'l19' },
    { id: 20, file: 'kaffee-leben.html', shortTitle: 'Kaffee & Langlebigkeit', title: '20. Kaffee & Langlebigkeit', prefix: 'l20' },
    { id: 21, file: 'fermentation-mikrobiom.html', shortTitle: 'Fermentation & Mikrobiom', title: '21. Fermentation & Mikrobiom', prefix: 'l21' },
    { id: 22, file: 'elefanten-namen.html', shortTitle: 'Elefanten & Namen', title: '22. Elefanten & Namen', prefix: 'l22' },
    { id: 23, file: 'geruch-gedaechtnis.html', shortTitle: 'Nase & Erinnerung', title: '23. Nase & Erinnerung', prefix: 'l23' },
    { id: 24, file: 'warum-traeumen-wir.html', shortTitle: 'Warum träumen wir?', title: '24. Warum träumen wir?', prefix: 'l24' },
    { id: 25, file: 'polarlichter-weltall.html', shortTitle: 'Rätsel Polarlichter', title: '25. Rätsel Polarlichter', prefix: 'l25' },
    { id: 26, file: 'tiefenwellen-ozean.html', shortTitle: 'Geheimnisvolle Tiefenwellen', title: '26. Geheimnisvolle Tiefenwellen', prefix: 'l26' },
    { id: 27, file: 'delfine-laerm.html', shortTitle: 'Delfine & Lärm', title: '27. Delfine & Lärm', prefix: 'l27' },
    { id: 28, file: 'pareidolie-gesichter.html', shortTitle: 'Gesichter überall', title: '28. Gesichter überall', prefix: 'l28' },
    { id: 29, file: 'kurze-traeume.html', shortTitle: 'Sekundenträume & Zeit', title: '29. Sekundenträume & Zeit', prefix: 'l29' },
    { id: 30, file: 'dackel-helden.html', shortTitle: 'Mutige Dackel', title: '30. Mutige Dackel', prefix: 'l30' }
  ];

  function getCompletedIds() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw === null) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_COMPLETED));
        return DEFAULT_COMPLETED.slice();
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return DEFAULT_COMPLETED.slice();
      return Array.from(new Set(parsed.map(Number).filter(n => LESSONS.some(l => l.id === n)))).sort((a, b) => a - b);
    } catch (e) {
      return DEFAULT_COMPLETED.slice();
    }
  }

  function saveCompletedIds(ids) {
    const clean = Array.from(new Set(ids.map(Number).filter(n => LESSONS.some(l => l.id === n)))).sort((a, b) => a - b);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
    } catch (e) {}
    return clean;
  }

  function resetToDefaults() {
    return saveCompletedIds(DEFAULT_COMPLETED);
  }

  function toggleLessonCompleted(id) {
    const current = getCompletedIds();
    const idx = current.indexOf(id);
    if (idx >= 0) {
      current.splice(idx, 1);
    } else {
      current.push(id);
    }
    return saveCompletedIds(current);
  }

  function getCurrentFilename() {
    const path = (window.location.pathname || '').split('/').pop() || '';
    return path === '' ? 'index.html' : path;
  }

  function getCurrentLessonId() {
    const file = getCurrentFilename();
    if (file === 'archiv.html' || file === 'wortschatz.html') return null;
    const found = LESSONS.find(l => l.file === file);
    return found ? found.id : null;
  }

  function isArchiveCollapsed() {
    try {
      return localStorage.getItem(COLLAPSE_KEY) === '1';
    } catch (e) {
      return false;
    }
  }

  function setArchiveCollapsed(val) {
    try {
      localStorage.setItem(COLLAPSE_KEY, val ? '1' : '0');
    } catch (e) {}
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderNav() {
    const nav = document.querySelector('nav[aria-label="Lektionsübersicht"]');
    if (!nav) return;

    const completedIds = getCompletedIds();
    const currentId = getCurrentLessonId();
    const currentFile = getCurrentFilename();
    const isArchivePage = currentFile === 'archiv.html';
    const isVocabPage = currentFile === 'wortschatz.html';

    const activeLessons = LESSONS.filter(l => !completedIds.includes(l.id));
    const archivedLessons = LESSONS.filter(l => completedIds.includes(l.id));
    const pct = Math.round((archivedLessons.length / LESSONS.length) * 100);
    const collapsed = isArchiveCollapsed();

    const activeHtml = activeLessons.length
      ? activeLessons.map(l => {
          const isCurrent = l.id === currentId;
          const cls = isCurrent
            ? 'flex items-center gap-1.5 px-2.5 py-2 rounded-lg border bg-[#009ee3] text-white border-[#009ee3] font-bold shadow-sm'
            : 'flex items-center gap-1.5 px-2.5 py-2 rounded-lg border bg-white/10 hover:bg-white/20 text-blue-100 border-white/15 transition';
          const badgeCls = isCurrent ? 'bg-white/20' : 'bg-white/10';
          return `<a href="${l.file}" class="${cls}">
            <span class="w-5 h-5 rounded-full ${badgeCls} flex items-center justify-center text-[10px] shrink-0">${l.id}</span>
            <span class="truncate">${escapeHtml(l.shortTitle)}</span>
          </a>`;
        }).join('\n')
      : `<div class="col-span-full text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-400/25 rounded-lg px-3 py-2">🎉 Всички теми са маркирани като направени и обединени в архива!</div>`;

    const archiveChipsHtml = archivedLessons.length
      ? archivedLessons.map(l => {
          const isCurrent = l.id === currentId;
          const cls = isCurrent
            ? 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border bg-emerald-500 text-white border-emerald-400 font-bold shadow-sm text-[11px]'
            : 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border bg-emerald-500/15 hover:bg-emerald-500/30 text-emerald-100 border-emerald-400/30 transition text-[11px]';
          return `<a href="${l.file}" class="${cls}" title="Направена тема (отвори урока)">
            <span class="text-emerald-300 font-bold">✓</span>
            <span class="font-bold">${l.id}.</span>
            <span>${escapeHtml(l.shortTitle)}</span>
          </a>`;
        }).join('\n')
      : `<span class="text-[11px] text-blue-300/80 italic">Все още няма архивирани теми.</span>`;

    const vocabLinkCls = isVocabPage
      ? 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-sky-300 text-slate-900 font-bold text-[11px] shadow-sm'
      : 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-sky-400/90 hover:bg-sky-300 text-slate-900 font-bold text-[11px] shadow-sm transition';

    const archiveLinkCls = isArchivePage
      ? 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-400 text-slate-900 font-bold text-[11px] shadow-sm'
      : 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-400/90 hover:bg-amber-300 text-slate-900 font-bold text-[11px] shadow-sm transition';

    nav.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div class="text-[11px] uppercase tracking-wider text-blue-200 font-bold flex items-center gap-2">
          <span>🎓</span> <span>Активни теми (${activeLessons.length}) • Deutsch (B1 ➔ B1+)</span>
          <span class="hidden sm:inline-flex items-center gap-1 bg-white/10 px-2 py-0.5 rounded-full text-[10px] text-emerald-200">
            Прогрес: ${archivedLessons.length}/${LESSONS.length} (${pct}%)
          </span>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <a href="wortschatz.html" class="${vocabLinkCls}">
            <span>📝</span> <span>Класен речник</span>
          </a>
          <a href="archiv.html" class="${archiveLinkCls}">
            <span>📦</span> <span>Обединен архив (${archivedLessons.length})</span>
          </a>
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1.5 text-xs">
        ${activeHtml}
      </div>
      <div class="mt-2.5 pt-2 border-t border-white/10">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <button type="button" id="toggle-archive-strip-btn" class="text-[11px] text-emerald-200 hover:text-white font-semibold flex items-center gap-1.5 transition">
            <span>📦</span>
            <span>Архивирани / Направени теми (${archivedLessons.length})</span>
            <span class="text-blue-300 text-[10px]">${collapsed ? '▼ Покажи' : '▲ Скрий'}</span>
          </button>
          <span class="text-[10px] text-blue-300/80 hidden sm:inline">Кликнете върху подчертана дума в текста за превод</span>
        </div>
        <div id="archive-strip-list" class="${collapsed ? 'hidden ' : ''}flex flex-wrap items-center gap-1.5 mt-2">
          ${archiveChipsHtml}
        </div>
      </div>
    `;

    const stripBtn = document.getElementById('toggle-archive-strip-btn');
    if (stripBtn) {
      stripBtn.addEventListener('click', function () {
        setArchiveCollapsed(!isArchiveCollapsed());
        renderNav();
      });
    }
  }

  function renderHeaderCompletionButton() {
    const currentId = getCurrentLessonId();
    if (!currentId) return;
    const header = document.querySelector('header');
    if (!header) return;
    const topRow = header.querySelector('.flex');
    if (!topRow) return;

    let btn = document.getElementById('lesson-archive-toggle-btn');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'lesson-archive-toggle-btn';
      btn.type = 'button';
      topRow.appendChild(btn);
      btn.addEventListener('click', function () {
        toggleLessonCompleted(currentId);
        renderAll();
      });
    }

    const isDone = getCompletedIds().includes(currentId);
    if (isDone) {
      btn.className = 'inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm transition cursor-pointer';
      btn.innerHTML = '<span>✓</span> <span>Направена • В архив (Върни в активни)</span>';
      btn.title = 'Кликнете, за да върнете темата в активните уроци';
    } else {
      btn.className = 'inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-white/15 hover:bg-emerald-500 text-white border border-white/25 hover:border-emerald-400 shadow-sm transition cursor-pointer';
      btn.innerHTML = '<span>☐</span> <span>Маркирай като направена (В архив)</span>';
      btn.title = 'Кликнете, за да преместите темата в архива на направените теми';
    }
  }

  function renderFooterArchiveState() {
    const footer = document.querySelector('footer');
    if (!footer) return;
    const completedIds = getCompletedIds();
    const currentId = getCurrentLessonId();
    const linksWrap = footer.querySelector('div');
    if (!linksWrap) return;

    const items = LESSONS.map(l => {
      const done = completedIds.includes(l.id);
      const mark = done ? '✓ ' : '';
      if (l.id === currentId) {
        return `<a href="${l.file}" class="text-slate-900 underline font-bold">${mark}${escapeHtml(l.title)}</a>`;
      }
      if (done) {
        return `<a href="${l.file}" class="text-emerald-700 hover:underline font-semibold">${mark}${escapeHtml(l.title)}</a>`;
      }
      return `<a href="${l.file}" class="text-[#009ee3] hover:underline">${escapeHtml(l.title)}</a>`;
    });

    const currentFile = getCurrentFilename();
    const vocabItem = `<a href="wortschatz.html" class="${currentFile === 'wortschatz.html' ? 'text-slate-900 underline font-bold' : 'text-sky-700 hover:underline font-bold'}">📝 Класен речник</a>`;
    const archiveItem = `<a href="archiv.html" class="${currentFile === 'archiv.html' ? 'text-slate-900 underline font-bold' : 'text-amber-700 hover:underline font-bold'}">📦 Обединен архив (${completedIds.length})</a>`;
    linksWrap.innerHTML = items.concat([vocabItem, archiveItem]).join('\n<span>•</span>\n');
  }

  // --- Shared Class Vocabulary Helper & In-Lesson Drawer ---
  const VOCAB_STORAGE_KEY = 'deutsch_class_vocab_v1';
  const VOCAB_API_BASE = (location.hostname === 'deutsch.bbozhanov.com' || location.hostname === '192.168.2.33')
    ? '/api/vocab'
    : 'https://deutsch.bbozhanov.com/api/vocab';

  const vocabState = {
    words: [],
    serverSynced: false,
    drawerMeanings: [],
    initialized: false,
    isOpen: false,
    els: null
  };

  function todayISO() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function dedupeVocabMeanings(items) {
    const seen = new Set();
    const out = [];
    (items || []).forEach(function (raw) {
      const s = String(raw == null ? '' : raw).replace(/\s+/g, ' ').trim();
      if (!s) return;
      const key = s.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        out.push(s);
      }
    });
    return out;
  }

  function parseVocabMeanings(raw) {
    if (Array.isArray(raw)) return dedupeVocabMeanings(raw);
    const text = String(raw == null ? '' : raw).trim();
    if (!text) return [];
    const parts = text.indexOf(';') !== -1 ? text.split(';') : text.split(',');
    return dedupeVocabMeanings(parts);
  }

  function readLocalVocab() {
    try {
      const raw = localStorage.getItem(VOCAB_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveLocalVocab(list) {
    try {
      localStorage.setItem(VOCAB_STORAGE_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function sortVocabWords(list) {
    return list.slice().sort(function (a, b) {
      const dA = a.session_date || '';
      const dB = b.session_date || '';
      if (dA !== dB) return dB.localeCompare(dA);
      return Number(b.id || 0) - Number(a.id || 0);
    });
  }

  async function fetchVocabTimeout(url, options, timeoutMs) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(function () { controller.abort(); }, timeoutMs || 8000) : null;
    try {
      const opts = Object.assign({}, options || {});
      if (controller) opts.signal = controller.signal;
      return await fetch(url, opts);
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function cleanWikiSnippet(txt) {
    return String(txt || '')
      .replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '')
      .replace(/<ref[^>]*\/>/gi, '')
      .replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '$2')
      .replace(/\[\[([^\]]+)\]\]/g, '$1')
      .replace(/''+/g, '')
      .replace(/\{\{[^}]+\}\}/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function parseWiktionaryForDrawer(title, wikitext, prefixHint) {
    const secMatch = wikitext.match(/==\s*[^=]*\(\{\{Sprache\|Deutsch\}\}\)[^=]*==([\s\S]*?)(?=\n==\s*[^=]|\s*$)/);
    const deSec = secMatch ? secMatch[1] : '';
    if (!deSec) return null;

    let pos = 'Ausdruck';
    if (/\{\{Wortart\|Substantiv\|Deutsch\}\}/.test(deSec)) pos = 'Nomen';
    else if (/\{\{Wortart\|Verb\|Deutsch\}\}/.test(deSec)) pos = 'Verb';
    else if (/\{\{Wortart\|Adjektiv\|Deutsch\}\}/.test(deSec)) pos = 'Adjektiv';
    else if (/\{\{Wortart\|Adverb\|Deutsch\}\}/.test(deSec)) pos = 'Adverb';

    let article = '';
    let forms = '';
    let wordOut = title;

    if (pos === 'Nomen') {
      wordOut = title.charAt(0).toUpperCase() + title.slice(1);
      const gm = deSec.match(/\|Genus(?:\s*1)?\s*=\s*([mfn])/i);
      if (gm) {
        const g = gm[1].toLowerCase();
        article = g === 'm' ? 'der' : (g === 'f' ? 'die' : 'das');
      } else if (/\{\{m\}\}/.test(deSec)) article = 'der';
      else if (/\{\{f\}\}/.test(deSec)) article = 'die';
      else if (/\{\{n\}\}/.test(deSec)) article = 'das';
      else if (prefixHint === 'der' || prefixHint === 'die' || prefixHint === 'das') article = prefixHint;

      const pm = deSec.match(/\|Nominativ Plural(?:\s*1)?\s*=\s*([^\n|]+)/);
      if (pm) {
        const pl = cleanWikiSnippet(pm[1]);
        forms = (!pl || pl === '-' || pl === '—' || /keiner/i.test(pl)) ? 'nur Sg.' : ('Pl. die ' + pl);
      }
    } else if (pos === 'Verb') {
      const p3 = cleanWikiSnippet((deSec.match(/\|Präsens_er,\s*sie,\s*es\s*=\s*([^\n|]+)/) || [])[1] || '');
      const pr = cleanWikiSnippet((deSec.match(/\|Präteritum_ich\s*=\s*([^\n|]+)/) || [])[1] || '');
      const p2 = cleanWikiSnippet((deSec.match(/\|Partizip II\s*=\s*([^\n|]+)/) || [])[1] || '');
      const hv = (deSec.match(/\|Hilfsverb\s*=\s*([^\n|]+)/) || [])[1] || 'haben';
      const aux = /sein/i.test(hv) ? 'ist' : 'hat';
      const parts = [];
      if (p3) parts.push(p3);
      if (pr) parts.push(pr);
      if (p2) parts.push(aux + ' ' + p2);
      forms = parts.join(', ');
    } else if (pos === 'Adjektiv') {
      const komp = cleanWikiSnippet((deSec.match(/\|Komparativ\s*=\s*([^\n|]+)/) || [])[1] || '');
      const sup = cleanWikiSnippet((deSec.match(/\|Superlativ\s*=\s*([^\n|]+)/) || [])[1] || '');
      const parts = [];
      if (komp && komp !== '-') parts.push(komp);
      if (sup && sup !== '-') parts.push(sup.startsWith('am ') ? sup : ('am ' + sup));
      forms = parts.join(', ');
    }

    const bgMatches = [];
    const bgRegex = /\{\{(?:Üt?|Üxx\d*)\|bg\|([^|}\n]+)/g;
    let m;
    while ((m = bgRegex.exec(deSec)) !== null && bgMatches.length < 6) {
      const tr = cleanWikiSnippet(m[1]).replace(/^[\s,;.-]+|[\s,;.?-]+$/g, '').trim();
      if (tr && tr !== '-' && tr !== '—' && !bgMatches.some(function (x) { return x.toLowerCase() === tr.toLowerCase(); })) {
        bgMatches.push(tr);
      }
    }

    let example = '';
    const exSecMatch = deSec.match(/\{\{Beispiele\}\}([\s\S]*?)(?=\n\{\{|$)/);
    if (exSecMatch) {
      const firstEx = exSecMatch[1].match(/:\[1\]\s*([^\n]+)/);
      if (firstEx) example = cleanWikiSnippet(firstEx[1]);
    }

    return {
      found: true,
      word: wordOut,
      pos: pos,
      article: article,
      forms: forms,
      meanings_bg: bgMatches,
      meaning_bg: bgMatches.join('; '),
      example_de: example,
      source: 'de.wiktionary.org'
    };
  }

  async function fetchMyMemoryFallback(query) {
    try {
      const url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(query) + '&langpair=de|bg';
      const resp = await fetchVocabTimeout(url, { method: 'GET' }, 6000);
      if (!resp.ok) return [];
      const data = await resp.json();
      const raw = [];
      if (data && data.responseData && data.responseData.translatedText) raw.push(data.responseData.translatedText);
      if (data && Array.isArray(data.matches)) {
        data.matches.forEach(function (item) {
          if (item && item.translation) raw.push(item.translation);
        });
      }
      const qLow = query.trim().toLowerCase();
      const out = [];
      raw.forEach(function (txt) {
        const s = String(txt || '').replace(/^[\s,;."„“'«»-]+|[\s,;."„“'«»-]+$/g, '').trim();
        if (!s || s.length > 80) return;
        if (/MYMEMORY|QUERY LENGTH LIMIT/i.test(s)) return;
        if (!/[а-яА-ЯЀ-ӿ]/.test(s)) return;
        if (s.toLowerCase() === qLow) return;
        out.push(s);
      });
      return dedupeVocabMeanings(out).slice(0, 6);
    } catch (e) {
      return [];
    }
  }

  async function lookupViaFallbackSources(rawQuery) {
    let q = rawQuery.trim().replace(/[.,;:!?]+$/, '');
    let prefixHint = '';
    const prefixMatch = q.match(/^(der|die|das|sich)\s+(.+)$/i);
    if (prefixMatch) {
      prefixHint = prefixMatch[1].toLowerCase();
      q = prefixMatch[2].trim();
    }
    const candidates = [];
    [q, q.charAt(0).toUpperCase() + q.slice(1), q.toLowerCase()].forEach(function (c) {
      if (c && !candidates.includes(c)) candidates.push(c);
    });

    const wikiPromise = (async function () {
      for (let i = 0; i < candidates.length; i++) {
        const title = candidates[i];
        const url = 'https://de.wiktionary.org/w/api.php?action=query&prop=revisions&rvprop=content&rvslots=main&format=json&redirects=1&origin=*&titles=' + encodeURIComponent(title);
        try {
          const resp = await fetchVocabTimeout(url, { method: 'GET' }, 7000);
          if (!resp.ok) continue;
          const data = await resp.json();
          const pages = data && data.query && data.query.pages ? Object.values(data.query.pages) : [];
          if (!pages.length || pages[0].missing !== undefined) continue;
          const page = pages[0];
          const rev = page.revisions && page.revisions[0];
          const content = rev && rev.slots && rev.slots.main ? rev.slots.main['*'] : (rev && rev['*']);
          if (!content) continue;
          const parsed = parseWiktionaryForDrawer(page.title || title, content, prefixHint);
          if (parsed) return parsed;
        } catch (e) {}
      }
      return null;
    })();

    const mmPromise = fetchMyMemoryFallback(q);
    const res = await Promise.all([wikiPromise, mmPromise]);
    const wikiRes = res[0];
    const mmMeanings = res[1] || [];

    if (wikiRes) {
      const merged = dedupeVocabMeanings((wikiRes.meanings_bg || []).concat(mmMeanings)).slice(0, 6);
      wikiRes.meanings_bg = merged;
      wikiRes.meaning_bg = merged.join('; ');
      if (mmMeanings.length) wikiRes.source = 'de.wiktionary.org + MyMemory';
      return wikiRes;
    }

    const isMulti = q.indexOf(' ') !== -1;
    return {
      found: mmMeanings.length > 0,
      word: prefixHint === 'sich' ? ('sich ' + q) : (prefixHint ? (q.charAt(0).toUpperCase() + q.slice(1)) : q),
      pos: isMulti ? 'Ausdruck' : (prefixHint === 'sich' ? 'Verb' : (prefixHint ? 'Nomen' : 'Ausdruck')),
      article: (prefixHint === 'der' || prefixHint === 'die' || prefixHint === 'das') ? prefixHint : '',
      forms: '',
      meanings_bg: mmMeanings,
      meaning_bg: mmMeanings.join('; '),
      example_de: '',
      source: mmMeanings.length ? 'mymemory.translated.net' : 'none'
    };
  }

  async function lookupVocabTerm(rawQuery) {
    try {
      const resp = await fetchVocabTimeout(VOCAB_API_BASE + '/lookup?q=' + encodeURIComponent(rawQuery), { method: 'GET' }, 9000);
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      return await resp.json();
    } catch (e) {
      return await lookupViaFallbackSources(rawQuery);
    }
  }

  function speakGermanText(text) {
    if (!('speechSynthesis' in window) || !text) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'de-DE';
      utter.rate = 0.95;
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const deVoice = voices.find(function (v) { return v.lang && v.lang.toLowerCase().startsWith('de'); });
      if (deVoice) utter.voice = deVoice;
      window.speechSynthesis.speak(utter);
    } catch (e) {}
  }

  function isWordForCurrentLesson(w, currentId) {
    const tag = 'Lektion ' + currentId;
    const lesson = String(w && w.lesson ? w.lesson : '').trim();
    return lesson === tag || lesson.indexOf(tag + ':') === 0;
  }

  function renderDrawerMeaningChips() {
    const e = vocabState.els;
    if (!e || !e.meaningChips) return;
    if (!vocabState.drawerMeanings.length) {
      e.meaningChips.innerHTML = '';
      return;
    }
    e.meaningChips.innerHTML = vocabState.drawerMeanings.map(function (m, idx) {
      return '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-sky-100 text-[#002f6c] border border-sky-200">' +
        '<span>' + escapeHtml(m) + '</span>' +
        '<button type="button" data-drawer-remove-idx="' + idx + '" title="Премахни" class="text-sky-700 hover:text-rose-600 font-bold leading-none cursor-pointer">×</button>' +
        '</span>';
    }).join('');
  }

  function setDrawerMeanings(items, syncInput) {
    vocabState.drawerMeanings = dedupeVocabMeanings(items);
    if (syncInput !== false && vocabState.els && vocabState.els.meaningInput) {
      vocabState.els.meaningInput.value = vocabState.drawerMeanings.join('; ');
    }
    renderDrawerMeaningChips();
  }

  function renderDrawerLessonList(currentId) {
    const e = vocabState.els;
    if (!e) return;
    const lessonWords = vocabState.words.filter(function (w) {
      return isWordForCurrentLesson(w, currentId);
    });
    if (e.fabCount) {
      e.fabCount.textContent = String(lessonWords.length);
    }
    if (e.listHeadingCount) {
      e.listHeadingCount.textContent = String(lessonWords.length);
    }
    if (!e.lessonList) return;

    if (!lessonWords.length) {
      e.lessonList.innerHTML = '<div class="p-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 text-xs text-slate-500 text-center">Все още няма запазени думи за Lektion ' + currentId + '. Добавете първата дума по-горе или кликнете „+ Речник“ в глосара.</div>';
      return;
    }

    e.lessonList.innerHTML = lessonWords.map(function (w) {
      const spoken = (w.article ? w.article + ' ' : '') + (w.word || '');
      const headHtml = (w.article ? '<span class="text-[#009ee3] font-bold mr-1">' + escapeHtml(w.article) + '</span>' : '') + escapeHtml(w.word || '');
      const meanings = parseVocabMeanings(w.meaning_bg || '');
      const meaningHtml = meanings.length
        ? '<div class="flex flex-wrap items-center gap-1 mt-1 text-xs">' +
            '<span class="font-bold text-[#002f6c]">' + escapeHtml(meanings[0]) + '</span>' +
            meanings.slice(1).map(function (m) {
              return '<span class="px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-sky-50 text-sky-900 border border-sky-200">' + escapeHtml(m) + '</span>';
            }).join('') +
          '</div>'
        : '';
      return '<div data-drawer-word-id="' + escapeHtml(w.id) + '" class="p-2.5 rounded-xl border border-slate-200 bg-white hover:border-sky-300 shadow-sm flex items-start justify-between gap-2">' +
        '<div class="min-w-0 flex-1">' +
          '<div class="flex flex-wrap items-center gap-1.5">' +
            '<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">' + escapeHtml(w.pos || 'Ausdruck') + '</span>' +
            '<span class="text-sm font-extrabold text-slate-900">' + headHtml + '</span>' +
            (w.forms ? '<span class="text-[11px] text-slate-500">' + escapeHtml(w.forms) + '</span>' : '') +
          '</div>' +
          meaningHtml +
          (w.example_de ? '<div class="text-[11px] text-slate-500 italic mt-1">„' + escapeHtml(w.example_de) + '“</div>' : '') +
        '</div>' +
        '<div class="flex items-center gap-1 shrink-0">' +
          '<button type="button" data-drawer-action="speak" data-speak="' + escapeHtml(spoken) + '" title="Произношение" class="w-7 h-7 rounded-lg bg-sky-50 hover:bg-[#009ee3] text-[#002f6c] hover:text-white border border-sky-200 text-xs flex items-center justify-center transition cursor-pointer">🔊</button>' +
          '<button type="button" data-drawer-action="delete" data-id="' + escapeHtml(w.id) + '" title="Изтрий" class="w-7 h-7 rounded-lg bg-slate-50 hover:bg-rose-100 text-slate-600 hover:text-rose-700 border border-slate-200 text-xs flex items-center justify-center transition cursor-pointer">🗑️</button>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  async function loadVocabForDrawer(currentId) {
    try {
      const resp = await fetchVocabTimeout(VOCAB_API_BASE + '/words', { method: 'GET' }, 7000);
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      const data = await resp.json();
      const list = Array.isArray(data.words) ? data.words : [];
      vocabState.words = sortVocabWords(list);
      saveLocalVocab(vocabState.words);
      vocabState.serverSynced = true;
    } catch (e) {
      vocabState.words = sortVocabWords(readLocalVocab());
      vocabState.serverSynced = false;
    }
    if (vocabState.els && vocabState.els.syncBadge) {
      vocabState.els.syncBadge.textContent = vocabState.serverSynced ? '🟢 Сървър' : '🟡 Локално';
    }
    renderDrawerLessonList(currentId);
  }

  function showDrawerLookupStatus(type, msg) {
    const el = vocabState.els && vocabState.els.lookupStatus;
    if (!el) return;
    el.className = 'text-[11px] px-2.5 py-1.5 rounded-lg border';
    if (type === 'loading') el.classList.add('bg-sky-50', 'border-sky-200', 'text-sky-900');
    else if (type === 'ok') el.classList.add('bg-emerald-50', 'border-emerald-200', 'text-emerald-900');
    else if (type === 'warn') el.classList.add('bg-amber-50', 'border-amber-200', 'text-amber-900');
    else el.classList.add('bg-rose-50', 'border-rose-200', 'text-rose-900');
    el.textContent = msg;
  }

  function hideDrawerLookupStatus() {
    const el = vocabState.els && vocabState.els.lookupStatus;
    if (el) {
      el.className = 'hidden text-[11px] px-2.5 py-1.5 rounded-lg border';
      el.textContent = '';
    }
  }

  function showDrawerFeedback(msg, isError) {
    const el = vocabState.els && vocabState.els.feedback;
    if (!el) return;
    el.textContent = msg;
    el.className = isError ? 'text-xs font-semibold text-rose-600' : 'text-xs font-semibold text-emerald-700';
    if (msg) {
      setTimeout(function () {
        if (el.textContent === msg) el.textContent = '';
      }, 4000);
    }
  }

  function clearDrawerForm() {
    const e = vocabState.els;
    if (!e) return;
    e.wordInput.value = '';
    e.posSelect.value = 'Nomen';
    e.articleSelect.value = '';
    e.formsInput.value = '';
    e.extraMeaningInput.value = '';
    setDrawerMeanings([], true);
    e.exampleInput.value = '';
    hideDrawerLookupStatus();
    e.feedback.textContent = '';
  }

  function openVocabDrawer(focusInput) {
    const e = vocabState.els;
    if (!e) return;
    vocabState.isOpen = true;
    e.drawer.classList.remove('translate-x-full');
    e.drawer.classList.add('translate-x-0');
    if (e.backdrop) e.backdrop.classList.remove('hidden');
    if (focusInput !== false && e.wordInput) {
      setTimeout(function () { e.wordInput.focus(); }, 60);
    }
  }

  function closeVocabDrawer() {
    const e = vocabState.els;
    if (!e) return;
    vocabState.isOpen = false;
    e.drawer.classList.add('translate-x-full');
    e.drawer.classList.remove('translate-x-0');
    if (e.backdrop) e.backdrop.classList.add('hidden');
  }

  async function runDrawerLookup(options) {
    const opts = options || {};
    const e = vocabState.els;
    if (!e) return;
    const raw = (e.wordInput.value || '').trim();
    if (!raw) {
      showDrawerLookupStatus('warn', 'Въведете немска дума за авто-попълване.');
      e.wordInput.focus();
      return;
    }

    e.lookupBtn.disabled = true;
    showDrawerLookupStatus('loading', '🔎 Търсене на форми и преводи за „' + raw + '“...');

    try {
      const result = await lookupVocabTerm(raw);
      const foundMeanings = (result && Array.isArray(result.meanings_bg) && result.meanings_bg.length)
        ? dedupeVocabMeanings(result.meanings_bg)
        : parseVocabMeanings((result && result.meaning_bg) || '');

      if (result && (result.found || foundMeanings.length || result.forms || result.article)) {
        if (result.word) e.wordInput.value = result.word;
        const allowedPos = ['Nomen', 'Verb', 'Adjektiv', 'Adverb', 'Ausdruck'];
        if (result.pos && allowedPos.includes(result.pos)) {
          e.posSelect.value = result.pos;
        }
        if (result.pos === 'Nomen') {
          e.articleSelect.value = (result.article === 'der' || result.article === 'die' || result.article === 'das') ? result.article : e.articleSelect.value;
        } else if (result.pos) {
          e.articleSelect.value = '';
        }
        if (result.forms || !opts.mergeExistingMeanings) {
          e.formsInput.value = result.forms || '';
        }
        if (opts.mergeExistingMeanings) {
          const existing = parseVocabMeanings(e.meaningInput.value || '');
          const base = existing.length ? existing : vocabState.drawerMeanings;
          setDrawerMeanings(base.concat(foundMeanings).slice(0, 8), true);
        } else {
          setDrawerMeanings(foundMeanings, true);
        }
        if (result.example_de || !opts.mergeExistingMeanings) {
          e.exampleInput.value = result.example_de || '';
        }
        showDrawerLookupStatus('ok', '✅ Попълнено (' + (result.source || 'сървър') + ').');
      } else {
        showDrawerLookupStatus('warn', '⚠️ Няма автоматичен резултат за „' + raw + '“. Попълнете ръчно.');
      }
    } catch (err) {
      showDrawerLookupStatus('err', '❌ Грешка при търсене: ' + err.message);
    } finally {
      e.lookupBtn.disabled = false;
    }
  }

  async function saveDrawerWord(currentId) {
    const e = vocabState.els;
    if (!e) return;
    const wordText = (e.wordInput.value || '').trim();
    if (!wordText) {
      showDrawerFeedback('Моля, въведете немска дума или израз.', true);
      e.wordInput.focus();
      return;
    }

    const fromMain = parseVocabMeanings(e.meaningInput.value || '');
    const fromExtra = parseVocabMeanings(e.extraMeaningInput.value || '');
    const finalMeanings = dedupeVocabMeanings((fromMain.length ? fromMain : vocabState.drawerMeanings).concat(fromExtra));

    const payload = {
      word: wordText,
      pos: e.posSelect.value || 'Ausdruck',
      article: e.articleSelect.value || '',
      forms: (e.formsInput.value || '').trim(),
      meaning_bg: finalMeanings.join('; '),
      example_de: (e.exampleInput.value || '').trim(),
      lesson: 'Lektion ' + currentId,
      session_date: todayISO(),
      notes: ''
    };

    e.saveBtn.disabled = true;
    try {
      let createdWord = null;
      try {
        const resp = await fetchVocabTimeout(VOCAB_API_BASE + '/words', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }, 7000);
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        const data = await resp.json();
        createdWord = data.word || Object.assign({ id: Date.now() }, payload);
        vocabState.serverSynced = true;
      } catch (err) {
        if (vocabState.serverSynced) throw err;
        createdWord = Object.assign({ id: Date.now(), created_at: new Date().toISOString() }, payload);
      }

      vocabState.words = sortVocabWords([createdWord].concat(vocabState.words));
      saveLocalVocab(vocabState.words);
      clearDrawerForm();
      renderDrawerLessonList(currentId);
      showDrawerFeedback('✓ Думата „' + createdWord.word + '“ е запазена!', false);
    } catch (err) {
      showDrawerFeedback('Грешка при запис: ' + err.message, true);
    } finally {
      e.saveBtn.disabled = false;
    }
  }

  async function deleteDrawerWord(id, currentId) {
    const target = vocabState.words.find(function (w) { return String(w.id) === String(id); });
    const label = target ? ((target.article ? target.article + ' ' : '') + target.word) : 'тази дума';
    if (!window.confirm('Сигурни ли сте, че искате да изтриете „' + label + '“?')) {
      return;
    }
    try {
      if (vocabState.serverSynced) {
        const resp = await fetchVocabTimeout(VOCAB_API_BASE + '/words/' + encodeURIComponent(id), {
          method: 'DELETE'
        }, 7000);
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
      }
      vocabState.words = vocabState.words.filter(function (w) { return String(w.id) !== String(id); });
      saveLocalVocab(vocabState.words);
      renderDrawerLessonList(currentId);
    } catch (err) {
      showDrawerFeedback('Неуспешно изтриване: ' + err.message, true);
    }
  }

  function parseGlossItem(glossEl) {
    const clone = glossEl.cloneNode(true);
    clone.querySelectorAll('.vocab-gloss-add').forEach(function (b) { b.remove(); });
    const fullText = (clone.textContent || '').replace(/^\s*•\s*/, '').replace(/\s+/g, ' ').trim();
    const strongEl = clone.querySelector('strong');
    const rawStrong = strongEl ? (strongEl.textContent || '').trim() : '';

    let head = rawStrong;
    let inlineForms = '';
    let posHint = '';
    let articleHint = '';

    if (head) {
      if (/\(nur Sg\.\)/i.test(head)) inlineForms = 'nur Sg.';
      if (/\(Adj\.\)/i.test(head)) posHint = 'Adjektiv';
      const commaIdx = head.indexOf(',');
      if (commaIdx !== -1) {
        const afterComma = head.slice(commaIdx + 1).trim();
        head = head.slice(0, commaIdx).trim();
        if (afterComma && !inlineForms) {
          inlineForms = /^[-¨]/.test(afterComma) ? ('Pl. ' + afterComma) : afterComma;
        }
      }
      head = head.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
      const artMatch = head.match(/^(der|die|das)\s+(.+)$/i);
      if (artMatch) {
        articleHint = artMatch[1].toLowerCase();
        posHint = 'Nomen';
      } else if (/^sich\s+/i.test(head)) {
        posHint = 'Verb';
      }
    }

    let rest = rawStrong && fullText.indexOf(rawStrong) !== -1
      ? fullText.slice(fullText.indexOf(rawStrong) + rawStrong.length).trim()
      : fullText;
    rest = rest.replace(/^,\s*/, '');
    const segments = rest.split(/\s*[–—]\s*/).map(function (s) { return s.trim(); }).filter(Boolean);

    let meaningBg = '';
    const extraForms = [];
    segments.forEach(function (seg) {
      if (/[а-яА-ЯЀ-ӿ]/.test(seg)) {
        meaningBg = meaningBg ? (meaningBg + '; ' + seg) : seg;
      } else if (seg && seg !== head) {
        extraForms.push(seg);
      }
    });
    if (!inlineForms && extraForms.length) {
      inlineForms = extraForms.join(', ');
    }
    if (!posHint && extraForms.length && !articleHint) {
      posHint = 'Verb';
    }

    return {
      word: head || fullText.split(/\s*[–—]\s*/)[0].trim(),
      meaning_bg: meaningBg,
      forms: inlineForms,
      pos: posHint,
      article: articleHint
    };
  }

  function enhanceGlossaryItems() {
    const items = document.querySelectorAll('#text-tab .gloss-item');
    items.forEach(function (item) {
      if (item.querySelector('.vocab-gloss-add')) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'vocab-gloss-add ml-1.5 inline-flex items-center px-1.5 py-0.5 rounded bg-sky-100 hover:bg-[#009ee3] text-[#002f6c] hover:text-white border border-sky-200 text-[10px] font-bold align-middle transition cursor-pointer';
      btn.textContent = '+ Речник';
      btn.title = 'Добави тази дума в Класния речник';
      btn.addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        const parsed = parseGlossItem(item);
        const e = vocabState.els;
        if (!e) return;
        clearDrawerForm();
        e.wordInput.value = parsed.word || '';
        if (parsed.pos) e.posSelect.value = parsed.pos;
        if (parsed.article) e.articleSelect.value = parsed.article;
        if (parsed.forms) e.formsInput.value = parsed.forms;
        if (parsed.meaning_bg) {
          setDrawerMeanings([parsed.meaning_bg], true);
        }
        openVocabDrawer(false);
        if (parsed.word) {
          runDrawerLookup({ mergeExistingMeanings: true });
        }
      });
      item.appendChild(btn);
    });
  }

  function initSelectionQuickAdd() {
    const pill = document.createElement('button');
    pill.id = 'vocab-selection-pill';
    pill.type = 'button';
    pill.className = 'hidden fixed z-50 px-3 py-1.5 rounded-full bg-[#002f6c] hover:bg-[#001f47] text-white border-2 border-[#009ee3] shadow-lg text-xs font-bold transition cursor-pointer whitespace-nowrap';
    document.body.appendChild(pill);

    let activeSelectionWord = '';

    function hidePill() {
      pill.classList.add('hidden');
      activeSelectionWord = '';
    }

    function checkSelection() {
      const sel = window.getSelection ? window.getSelection() : null;
      if (!sel || sel.isCollapsed || !sel.rangeCount) {
        hidePill();
        return;
      }
      const range = sel.getRangeAt(0);
      const container = range.commonAncestorContainer;
      const elem = container.nodeType === 1 ? container : container.parentElement;
      if (!elem || !elem.closest('#text-tab .tts-paragraph')) {
        hidePill();
        return;
      }
      const raw = sel.toString()
        .replace(/^[„“"'«»()\[\]\s]+|[.,;:!?…"„“"'«»()\[\]\s]+$/g, '')
        .replace(/\s+/g, ' ')
        .trim();
      if (raw.length < 2 || raw.length > 45) {
        hidePill();
        return;
      }
      if (!/^[a-zA-ZäöüÄÖÜß\s-]+$/.test(raw)) {
        hidePill();
        return;
      }
      const words = raw.split(/\s+/).filter(Boolean);
      if (words.length < 1 || words.length > 4) {
        hidePill();
        return;
      }

      const rect = range.getBoundingClientRect();
      if (!rect || (rect.width === 0 && rect.height === 0)) {
        hidePill();
        return;
      }

      activeSelectionWord = raw;
      pill.textContent = '📝 + „' + raw + '“ в речника';
      pill.classList.remove('hidden');

      const pillWidth = pill.offsetWidth || 180;
      const left = Math.max(8, Math.min(window.innerWidth - pillWidth - 8, rect.left + rect.width / 2 - pillWidth / 2));
      const top = rect.top > 44 ? (rect.top - 38) : (rect.bottom + 8);
      pill.style.left = Math.round(left) + 'px';
      pill.style.top = Math.round(top) + 'px';
    }

    pill.addEventListener('mousedown', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
    });
    pill.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      const word = activeSelectionWord;
      hidePill();
      if (!word || !vocabState.els) return;
      clearDrawerForm();
      vocabState.els.wordInput.value = word;
      openVocabDrawer(false);
      runDrawerLookup({ mergeExistingMeanings: false });
    });

    const textTab = document.getElementById('text-tab');
    if (textTab) {
      textTab.addEventListener('mouseup', function (ev) {
        if (ev.target && ev.target.closest && ev.target.closest('.tts-paragraph')) {
          setTimeout(checkSelection, 10);
        } else {
          hidePill();
        }
      });
      textTab.addEventListener('keyup', function (ev) {
        if (ev.target && ev.target.closest && ev.target.closest('.tts-paragraph')) {
          setTimeout(checkSelection, 10);
        }
      });
    }
    document.addEventListener('mousedown', function (ev) {
      if (ev.target !== pill && !pill.contains(ev.target)) {
        hidePill();
      }
    });
    window.addEventListener('scroll', hidePill, { passive: true });
  }

  function initLessonVocabTools() {
    const currentId = getCurrentLessonId();
    if (currentId === null) return;

    enhanceGlossaryItems();
    if (vocabState.initialized) return;
    vocabState.initialized = true;

    const lessonObj = LESSONS.find(function (l) { return l.id === currentId; });
    const lessonTag = 'Lektion ' + currentId + (lessonObj ? ': ' + lessonObj.shortTitle : '');

    // Floating Action Button
    const fab = document.createElement('button');
    fab.id = 'vocab-drawer-fab';
    fab.type = 'button';
    fab.className = 'fixed bottom-5 right-5 z-40 bg-[#002f6c] hover:bg-[#001f47] text-white shadow-xl rounded-full px-4 py-3 flex items-center gap-2 border-2 border-[#009ee3] text-xs sm:text-sm font-bold transition cursor-pointer';
    fab.innerHTML = '<span>📝 + Класен речник</span><span id="vocab-drawer-count" class="bg-[#009ee3] text-white text-[11px] font-extrabold px-2 py-0.5 rounded-full min-w-[22px] text-center">0</span>';
    document.body.appendChild(fab);

    // Backdrop
    const backdrop = document.createElement('div');
    backdrop.id = 'vocab-drawer-backdrop';
    backdrop.className = 'hidden fixed inset-0 bg-slate-900/30 z-40';
    document.body.appendChild(backdrop);

    // Slide-Over Right Drawer
    const drawer = document.createElement('aside');
    drawer.id = 'vocab-drawer';
    drawer.setAttribute('aria-label', 'Класен речник');
    drawer.className = 'fixed top-0 right-0 h-full w-full sm:w-[430px] bg-white shadow-2xl z-50 border-l border-slate-200 flex flex-col transform translate-x-full transition-transform duration-200';
    drawer.innerHTML = `
      <div class="bg-[#002f6c] text-white px-4 py-3.5 flex items-center justify-between gap-2 border-b-2 border-[#009ee3] shrink-0">
        <div class="min-w-0">
          <div class="text-sm font-extrabold flex items-center gap-1.5">
            <span>📝</span> <span>Класен речник</span>
            <span id="drawer-sync-badge" class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/15 text-blue-100">⏳</span>
          </div>
          <div class="text-[11px] text-sky-200 font-semibold truncate">📘 ${escapeHtml(lessonTag)}</div>
        </div>
        <button id="drawer-close-btn" type="button" title="Затвори (Esc)" class="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-sm flex items-center justify-center transition cursor-pointer">✖</button>
      </div>
      <div class="flex-1 overflow-y-auto p-4 space-y-4">
        <div class="space-y-2.5 bg-sky-50/70 p-3 rounded-xl border border-sky-200">
          <div class="flex gap-2">
            <input id="drawer-word-input" type="text" autocomplete="off" placeholder="Немска дума или израз..." class="flex-1 min-w-0 px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:border-[#009ee3]">
            <button id="drawer-lookup-btn" type="button" class="px-3 py-2 rounded-lg bg-[#009ee3] hover:bg-[#0086c3] text-white text-xs font-bold shadow-sm transition shrink-0 cursor-pointer disabled:opacity-60">✨ Авто</button>
          </div>
          <div id="drawer-lookup-status" class="hidden text-[11px] px-2.5 py-1.5 rounded-lg border"></div>
          <div class="grid grid-cols-2 gap-2">
            <div>
              <label for="drawer-pos" class="block text-[11px] font-bold text-slate-700 mb-0.5">Част на речта</label>
              <select id="drawer-pos" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-800 focus:outline-none focus:border-[#009ee3]">
                <option value="Nomen">Nomen</option>
                <option value="Verb">Verb</option>
                <option value="Adjektiv">Adjektiv</option>
                <option value="Adverb">Adverb</option>
                <option value="Ausdruck">Ausdruck</option>
              </select>
            </div>
            <div>
              <label for="drawer-article" class="block text-[11px] font-bold text-slate-700 mb-0.5">Род</label>
              <select id="drawer-article" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-800 focus:outline-none focus:border-[#009ee3]">
                <option value="">—</option>
                <option value="der">der</option>
                <option value="die">die</option>
                <option value="das">das</option>
              </select>
            </div>
          </div>
          <div>
            <label for="drawer-forms" class="block text-[11px] font-bold text-slate-700 mb-0.5">Форми (Мн.ч. / Глагол)</label>
            <input id="drawer-forms" type="text" placeholder="напр. Pl. die ... / Prät., Part. II" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-800 focus:outline-none focus:border-[#009ee3]">
          </div>
          <div>
            <label for="drawer-meaning-input" class="block text-[11px] font-bold text-slate-700 mb-0.5">Значения на български</label>
            <input id="drawer-meaning-input" type="text" placeholder="напр. черупка; кора" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-800 focus:outline-none focus:border-[#009ee3]">
            <div id="drawer-meaning-chips" class="flex flex-wrap gap-1 mt-1.5 empty:hidden"></div>
            <div class="flex gap-1.5 mt-1.5">
              <input id="drawer-extra-meaning" type="text" autocomplete="off" placeholder="Друго значение (BG)..." class="flex-1 min-w-0 px-2 py-1 rounded-lg border border-slate-300 bg-white text-xs text-slate-800 focus:outline-none focus:border-[#009ee3]">
              <button id="drawer-add-meaning-btn" type="button" class="px-2.5 py-1 rounded-lg bg-white hover:bg-[#009ee3] text-[#002f6c] hover:text-white border border-sky-300 text-[11px] font-bold transition shrink-0 cursor-pointer">+ Добави друго значение</button>
            </div>
          </div>
          <div>
            <label for="drawer-example" class="block text-[11px] font-bold text-slate-700 mb-0.5">Примерно изречение</label>
            <input id="drawer-example" type="text" placeholder="Пример на немски (по желание)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-800 focus:outline-none focus:border-[#009ee3]">
          </div>
          <div class="flex items-center gap-2 pt-1">
            <button id="drawer-save-btn" type="button" class="flex-1 px-3 py-2 rounded-xl bg-[#002f6c] hover:bg-[#001f47] text-white text-xs font-bold shadow-sm transition cursor-pointer disabled:opacity-60">💾 Запази думата</button>
            <button id="drawer-clear-btn" type="button" class="px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold transition cursor-pointer">Изчисти</button>
          </div>
          <div id="drawer-feedback" class="text-xs font-semibold"></div>
        </div>
        <div class="border-t border-slate-200 pt-3 space-y-2">
          <div class="flex items-center justify-between">
            <h3 class="text-xs font-extrabold uppercase tracking-wide text-slate-600">Думи за Lektion ${currentId}</h3>
            <span id="drawer-lesson-count" class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-sky-100 text-[#002f6c]">0</span>
          </div>
          <div id="drawer-lesson-list" class="space-y-2"></div>
        </div>
      </div>
      <div class="px-4 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
        <a href="wortschatz.html" class="text-xs font-bold text-[#002f6c] hover:text-[#009ee3] hover:underline">Отвори целия Класен речник →</a>
      </div>
    `;
    document.body.appendChild(drawer);

    vocabState.els = {
      fab: fab,
      fabCount: document.getElementById('vocab-drawer-count'),
      backdrop: backdrop,
      drawer: drawer,
      closeBtn: document.getElementById('drawer-close-btn'),
      syncBadge: document.getElementById('drawer-sync-badge'),
      wordInput: document.getElementById('drawer-word-input'),
      lookupBtn: document.getElementById('drawer-lookup-btn'),
      lookupStatus: document.getElementById('drawer-lookup-status'),
      posSelect: document.getElementById('drawer-pos'),
      articleSelect: document.getElementById('drawer-article'),
      formsInput: document.getElementById('drawer-forms'),
      meaningInput: document.getElementById('drawer-meaning-input'),
      meaningChips: document.getElementById('drawer-meaning-chips'),
      extraMeaningInput: document.getElementById('drawer-extra-meaning'),
      addMeaningBtn: document.getElementById('drawer-add-meaning-btn'),
      exampleInput: document.getElementById('drawer-example'),
      saveBtn: document.getElementById('drawer-save-btn'),
      clearBtn: document.getElementById('drawer-clear-btn'),
      feedback: document.getElementById('drawer-feedback'),
      listHeadingCount: document.getElementById('drawer-lesson-count'),
      lessonList: document.getElementById('drawer-lesson-list')
    };

    const e = vocabState.els;
    fab.addEventListener('click', function () {
      if (vocabState.isOpen) closeVocabDrawer();
      else openVocabDrawer(true);
    });
    e.closeBtn.addEventListener('click', closeVocabDrawer);
    backdrop.addEventListener('click', closeVocabDrawer);
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && vocabState.isOpen) {
        closeVocabDrawer();
      }
    });

    e.lookupBtn.addEventListener('click', function () { runDrawerLookup({ mergeExistingMeanings: false }); });
    e.wordInput.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        runDrawerLookup({ mergeExistingMeanings: false });
      }
    });

    function appendDrawerExtraMeaning() {
      const val = (e.extraMeaningInput.value || '').trim();
      if (!val) {
        e.extraMeaningInput.focus();
        return;
      }
      const added = parseVocabMeanings(val);
      if (added.length) {
        setDrawerMeanings(vocabState.drawerMeanings.concat(added), true);
      }
      e.extraMeaningInput.value = '';
      e.extraMeaningInput.focus();
    }

    e.addMeaningBtn.addEventListener('click', appendDrawerExtraMeaning);
    e.extraMeaningInput.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        appendDrawerExtraMeaning();
      }
    });
    e.meaningInput.addEventListener('input', function () {
      setDrawerMeanings(parseVocabMeanings(e.meaningInput.value), false);
    });
    e.meaningChips.addEventListener('click', function (ev) {
      const btn = ev.target.closest('button[data-drawer-remove-idx]');
      if (!btn) return;
      const idx = Number(btn.getAttribute('data-drawer-remove-idx'));
      if (!Number.isNaN(idx) && idx >= 0 && idx < vocabState.drawerMeanings.length) {
        const next = vocabState.drawerMeanings.slice();
        next.splice(idx, 1);
        setDrawerMeanings(next, true);
      }
    });

    e.saveBtn.addEventListener('click', function () { saveDrawerWord(currentId); });
    e.clearBtn.addEventListener('click', clearDrawerForm);

    e.lessonList.addEventListener('click', function (ev) {
      const btn = ev.target.closest('button[data-drawer-action]');
      if (!btn) return;
      const action = btn.getAttribute('data-drawer-action');
      if (action === 'speak') {
        speakGermanText(btn.getAttribute('data-speak') || '');
      } else if (action === 'delete') {
        deleteDrawerWord(btn.getAttribute('data-id'), currentId);
      }
    });

    initSelectionQuickAdd();
    loadVocabForDrawer(currentId);
  }

  function renderAll() {
    renderNav();
    renderHeaderCompletionButton();
    renderFooterArchiveState();
    initLessonVocabTools();
    if (typeof window.onCourseProgressUpdated === 'function') {
      window.onCourseProgressUpdated(getCompletedIds());
    }
  }

  window.CourseProgress = {
    LESSONS: LESSONS,
    DEFAULT_COMPLETED: DEFAULT_COMPLETED,
    getCompletedIds: getCompletedIds,
    saveCompletedIds: saveCompletedIds,
    toggleLessonCompleted: toggleLessonCompleted,
    resetToDefaults: resetToDefaults,
    renderAll: renderAll
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderAll);
  } else {
    renderAll();
  }
})();
