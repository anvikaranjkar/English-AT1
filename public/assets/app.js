(function () {
  'use strict';
  const drills = globalThis.PAPER_DRILLS;
  const archive = globalThis.PAPER_ARCHIVE;
  const lessons = globalThis.PAPER_LESSONS;

  const mockPapers = globalThis.PAPER_MOCKS.map(p => ({...p, items:p.questions.map(id => drills.find(q => q.id===id))}));
  const paperById = new Map(mockPapers.map(p => [p.id,p]));
  const studyDrills = drills.filter(q => !q.mockId);
  const shortDrills = studyDrills.filter(q => q.kind==='Short answer');
  const thesisDrills = studyDrills.filter(q => q.kind==='Thesis');
  const tracks = {
    mixed:{name:'Mixed practice', blurb:'Rotate through short answers, extended responses and thesis writing.'},
    quick:{name:'2–3 marks', blurb:'Practise clear inferences and explain a small textual detail.'},
    core:{name:'4–5 marks', blurb:'Develop a line of analysis or a comparison across two texts.'},
    stretch:{name:'6–8 marks', blurb:'Sustain a judgement, qualification or developed comparison.'},
    thesis:{name:'Thesis writing', blurb:'Write a defensible answer and test it against possible lines of proof.'}
  };
  const playlists = {
    quick:shortDrills.filter(q => q.marks<=3),
    core:shortDrills.filter(q => q.marks>=4 && q.marks<=5),
    stretch:shortDrills.filter(q => q.marks>=6),
    thesis:thesisDrills
  };
  playlists.mixed = mixedPlaylist();
  const storageKey = 'paper-one-hsc-2027-v1';
  const view = document.getElementById('view');
  const status = document.getElementById('status');
  const sydney = new Intl.DateTimeFormat('en-CA', {timeZone:'Australia/Sydney', year:'numeric', month:'2-digit', day:'2-digit'});
  const readableDate = new Intl.DateTimeFormat('en-AU', {timeZone:'Australia/Sydney', weekday:'long', day:'numeric', month:'long'});
  const gaps = {
    'Question focus':'Circle the exact relationship or judgement the question asks for. Rewrite your first sentence to answer it.',
    'Evidence choice':'Swap in the shortest detail that makes your interpretation possible. Explain what would change if the detail were absent.',
    'Analysis of effect':'Choose one word, placement or structural shift. Explain what it does in this moment and what it reveals about the experience.',
    'Comparison':'Put both texts in one claim. Compare what they reveal and how their choices make it visible.',
    'Thesis judgement':'Give a clear answer about how, why or how far. Test it with two different scenes.',
    'Timing or clarity':'Practise that mark value again. Start with the answer, group evidence by idea and leave 30 seconds to check the verb.',
    'No clear gap':'Try a different form or command verb next. Check that the same quality holds under time.'
  };

  let persistenceError = false;
  let state;
  let activeQuestion = null;
  let activePaper = null;
  let lastToast;
  let bankLimit = 32;
  let filters = {search:'',source:'',form:'',marks:'',focus:'',status:''};
  const h = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const list = items => `<ul class="bullets">${items.map(item => `<li>${h(item)}</li>`).join('')}</ul>`;
  const link = (title, href, cls = '') => `<a class="${cls}" href="${h(href)}"${href.startsWith('https:') || href.startsWith('http:') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${h(title)}</a>`;
  const allQuestions = () => [...drills, ...archive.questions, ...state.custom];
  const lookup = id => allQuestions().find(q => q.id === id);
  const practise = id => `#practice/${id}`;
  const getRecord = id => state.records[id] || {};
  const scored = id => Number.isInteger(getRecord(id).score);
  const shortCount = () => shortDrills.filter(q => scored(q.id)).length;
  const wordCount = text => text.trim() ? text.trim().split(/\s+/u).length : 0;
  const classFor = q => q.source || (q.mockId ? 'Mock sections' : 'Skill drills');
  const timerId = paper => 'paper-'+paper.id;
  const locked = record => typeof record.firstDraft === 'string';
  const sydneyKey = () => {
    const bits = Object.fromEntries(sydney.formatToParts(new Date()).map(part => [part.type, part.value]));
    return `${bits.year}-${bits.month}-${bits.day}`;
  };
  function addDays(day, count) {
    const at = new Date(day + 'T12:00:00Z');
    at.setUTCDate(at.getUTCDate() + count);
    return at.toISOString().slice(0,10);
  }
  function blankState() {
    return {version:1, records:{}, daily:null, track:'mixed', timers:{}, custom:[], paperSubmissions:{}, resources:[]};
  }
  function readState() {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? cleanState(JSON.parse(raw)) : blankState();
    } catch {
      persistenceError = true;
      return blankState();
    }
  }
  function cleanState(raw) {
    if (!raw || raw.version !== 1 || !raw.records || typeof raw.records !== 'object') throw Error('Unsupported backup.');
    const clean = blankState();
    const custom = Array.isArray(raw.custom) ? raw.custom : [];
    clean.custom = custom.filter(q => q && /^custom-[a-z0-9-]+$/.test(q.id) && typeof q.title === 'string' &&
      typeof q.prompt === 'string' && q.prompt.length <= 3000 && typeof q.stimulusText === 'string' &&
      q.stimulusText.length <= 18000 && Number.isInteger(q.marks) && q.marks >= 1 && q.marks <= 10 &&
      ['Thesis','Short answer'].includes(q.kind) && (q.kind !== 'Thesis' || q.marks === 4)).slice(0,200).map(customQuestion);
    const questions = [...drills,...archive.questions,...clean.custom];
    if (Object.hasOwn(tracks,raw.track)) clean.track = raw.track;
    if (Array.isArray(raw.resources)) {
      clean.resources = raw.resources.filter(item => item && typeof item.title==='string' && validResource(item.url))
        .slice(0,100).map(item => ({title:item.title.slice(0,100),url:item.url}));
    }
    const textFields = ['draft','firstDraft','revision','note'];
    const dates = ['scoredAt','reviewOn','reviewDone'];
    for (const q of questions) {
      const source = Object.hasOwn(raw.records,q.id) ? raw.records[q.id] : null;
      if (!source || typeof source !== 'object') continue;
      const record = {};
      for (const field of textFields) {
        if (typeof source[field] === 'string') record[field] = source[field].slice(0,24000);
      }
      for (const field of dates) {
        if (typeof source[field] === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(source[field])) record[field] = source[field];
      }
      if (Number.isInteger(source.score) && source.score >= 0 && source.score <= q.marks) record.score = source.score;
      if (Object.hasOwn(gaps,source.gap)) record.gap = source.gap;
      clean.records[q.id] = record;
    }
    if (raw.daily && typeof raw.daily.day === 'string' && questions.some(q => q.id === raw.daily.id)) {
      clean.daily = {day:raw.daily.day, id:raw.daily.id, track:Object.hasOwn(tracks,raw.daily.track) ? raw.daily.track : clean.track};
    }
    for (const id of [...questions.map(q => q.id), ...mockPapers.map(timerId)]) {
      const legacyId = id===timerId(mockPapers[0]) ? 'mock' : id;
      const timer = raw.timers && (raw.timers[id] || raw.timers[legacyId]);
      if (timer && Number.isFinite(timer.end) && Number.isFinite(timer.total) && timer.total>0) {
        clean.timers[id] = {end:timer.end,total:timer.total};
        if (Number.isFinite(timer.stoppedAt)) clean.timers[id].stoppedAt = timer.stoppedAt;
      }
    }
    for (const paper of mockPapers) {
      const submission = raw.paperSubmissions?.[paper.id];
      if (typeof submission === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(submission)) {
        clean.paperSubmissions[paper.id] = submission;
      }
    }
    return clean;
  }
  function persist() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
      persistenceError = false;
    } catch {
      persistenceError = true;
    }
    const indicator = document.getElementById('save-indicator');
    if (indicator) {
      indicator.textContent = persistenceError ? 'Browser storage unavailable. Export a backup in Progress.' : 'Saved in this browser';
      indicator.classList.toggle('form-error',persistenceError);
    }
  }
  function updateRecord(id, values) {
    state.records[id] = {...getRecord(id),...values};
    persist();
  }
  function toast(message) {
    clearTimeout(lastToast);
    status.textContent = message;
    lastToast = setTimeout(() => { status.textContent = ''; },5000);
  }

  function mixedPlaylist() {
    const buckets = Object.fromEntries(Object.entries(playlists).map(([name,questions]) => [name,[...questions]]));
    const ordered = [];
    while (buckets.quick.length || buckets.core.length || buckets.stretch.length || buckets.thesis.length) {
      for (const key of ['core','quick','stretch','core','quick','thesis','stretch']) {
        if (buckets[key].length) ordered.push(buckets[key].shift());
      }
    }
    return ordered;
  }
  function today() {
    const day = sydneyKey();
    if (state.daily?.day===day && state.daily.track===state.track) return lookup(state.daily.id);
    const q = playlists[state.track].find(item => !scored(item.id));
    if (!q) return null;
    state.daily = {day, id:q.id, track:state.track};
    persist();
    return q;
  }
  function dueQuestions() {
    const date = sydneyKey();
    return allQuestions().filter(q => {
      const rec = getRecord(q.id);
      return rec.reviewOn && rec.reviewOn <= date && !rec.reviewDone;
    });
  }
  function heading(kicker,title,description = '') {
    return `<header class="page-heading"><p class="eyebrow">${h(kicker)}</p><h1>${h(title)}</h1>${description ? `<p>${h(description)}</p>` : ''}</header>`;
  }

  function sidePlan(q) {
    const plan = playlists[state.track];
    const count = plan.filter(item => scored(item.id)).length;
    const upcoming = [q,...plan.filter(item => item.id!==q?.id && !scored(item.id))].filter(Boolean).slice(0,5);
    const due = dueQuestions();
    return `<aside class="side stacked" aria-label="Practice options">
      <section class="card">
      <h2 class="card-heading">Practice track</h2>
      <label class="answer-label" for="daily-track">Daily question type</label>
      <select id="daily-track">${Object.entries(tracks).map(([key,track]) => option(key,track.name,state.track)).join('')}</select>
      <p class="hint question-context">${h(tracks[state.track].blurb)}</p>
      <progress class="plan-progress" value="${count}" max="${plan.length}" aria-label="Drills marked in this track"></progress>
      <p class="hint">${count} of ${plan.length} marked in this track</p>
      ${upcoming.length ? `<ol class="side-list">${upcoming.map(item => `<li><a href="${practise(item.id)}"${item.id===q?.id?' aria-current="true"':''}>${h(item.title)}</a><small>${h(item.kind==='Thesis'?'Thesis':item.marks+' marks')}${scored(item.id)?' · marked':''}</small></li>`).join('')}</ol>` : ''}
      <div class="actions question-context">${link('Browse all drills','#bank','btn small')}</div></section>
      <section class="card"><h3 class="card-heading">Revisit a weak answer</h3>
      ${due.length ? `<ul class="side-list">${due.slice(0,3).map(item => `<li>${link(item.title,practise(item.id))}<small>${h(getRecord(item.id).gap)}</small></li>`).join('')}</ul>` : '<p class="hint">When you record a mark below full marks, the question returns here two days later.</p>'}</section>
    </aside>`;
  }
  function timerRow(id, minutes, primaryLabel) {
    const running = Boolean(state.timers[id]);
    return `<div class="timer-row" data-timer-id="${h(id)}">
      <span class="timer" aria-label="Time remaining">${minutes}:00</span>
      <button class="btn small" data-action="start-timer" data-minutes="${minutes}" data-id="${h(id)}"${running ? ' disabled' : ''}>${h(primaryLabel || 'Start timer')}</button>
      <button class="btn small" data-action="reset-timer" data-id="${h(id)}"${running ? '' : ' hidden'}>Reset timer</button>
      <span class="hint" data-time-message></span>
    </div>`;
  }

  function renderStimuli(q, prefix = true) {
    return q.stimuli.map((s,i) => {
      const label = prefix && q.stimuli.length > 1 ? `Text ${i+1} · ` : '';
      if (s.visual) {
        const art = globalThis.PAPER_VISUALS[s.visual];
        return `<figure class="stimulus"><figcaption>${h(label + s.title)} · Visual text</figcaption>
          <div class="poster ${h(s.visual)}" role="img" aria-label="${h(s.alt)}">${art}</div>
          <details><summary>Text description</summary><p>${h(s.alt)}</p></details></figure>`;
      }
      return `<figure class="stimulus"><figcaption>${h(label + s.title)} · ${h(s.form)}</figcaption><p class="stimulus-copy">${h(s.body)}</p></figure>`;
    }).join('');
  }
  function markBands(q) {
    if (q.kind === 'Thesis') {
      return ['4 · Direct, defensible judgement. Explains the relationship in the prompt and sets up distinct lines of proof.',
        '3 · Clear answer with one aspect, qualification or line of proof underdeveloped.',
        '2 · Relevant claim. Much of the opening repeats the question or lists ideas.',
        '1 · Names a topic or relevant text detail.', '0 · No relevant response.'];
    }
    if (q.marks>=6) {
      return [
        `${q.marks} · Sustains a precise answer, develops how the choices work and supports every major part of the question.`,
        `${q.marks-2}–${q.marks-1} · Develops a clear interpretation with relevant detailed evidence. One aspect, qualification or comparison could go further.`,
        `${Math.max(2,q.marks-4)}–${q.marks-3} · Explains some evidence. The argument, scope or links between examples are uneven.`,
        '1–'+(q.marks-5)+' · Identifies a relevant idea or detail with limited explanation.',
        '0 · No relevant response.'
      ].map(line => line.replace('1–1 ·','1 ·'));
    }
    return [
      `${q.marks} · Gives a clear, sustained answer to the exact question. Analyses well-chosen details and meets the command verb.`,
      q.marks > 2 ? `${q.marks-1} · Gives a sound answer with relevant evidence. One part of the explanation, judgement or comparison needs development.` :
        q.marks===2 ? '1 · Identifies part of the idea or uses limited evidence.' : '',
      q.marks > 3 ? `1–${q.marks-2} · Shows partial understanding. Low marks tend to recount, make a generic claim or leave key details unexplained.` :
        q.marks === 3 ? '1 · Identifies a relevant idea or example with little explanation.' : '',
      '0 · No relevant response.'
    ].filter(Boolean);
  }
  function renderMarking(q, r) {
    const scoreOptions = Array.from({length:r.firstDraft ? q.marks+1 : 1},(_,i) => `<option value="${i}"${r.score === i ? ' selected' : ''}>${i} / ${q.marks}</option>`).join('');
    const gapOptions = Object.keys(gaps).map(key => `<option value="${h(key)}"${r.gap === key ? ' selected' : ''}>${h(key)}</option>`).join('');
    const feedback = q.guide ? `<p>Match your answer to the criteria for <strong>${h(q.number)}</strong>. Read the sample as one way to earn the mark and check how it uses the stimulus.</p>
      <div class="actions question-context">${link('Open marking guidelines',q.guide,'btn primary')}${q.pack ? link('Examiner feedback and paper pack',q.pack,'btn') : ''}</div>
      <p class="hint">Write down the first gap you can point to in your response. Use the official rubric for the score.</p>` :
      `<p class="hint">Use the closest description below as a practice score. ${q.kind === 'Thesis' ? 'This is a four-point check on a thesis alone.' : 'Use the original marking guide when you practise an official question.'}</p>
      ${q.checks?.length ? `<h3>What to look for</h3>${list(q.checks)}` : ''}
      <details><summary>Show practice scoring guide</summary>${list(markBands(q))}</details>
      ${q.model ? `<details><summary>Reveal a worked answer</summary><div class="model">${h(q.model)}</div></details>` : ''}`;
    return `<section class="marking" id="self-mark" aria-labelledby="mark-title">
      <h3 id="mark-title" tabindex="-1">Self-mark your first answer</h3>
      ${r.firstDraft ? '' : '<p class="archive-note">This question was left blank. The first-attempt score is 0.</p>'}
      ${feedback}
      <form id="mark-form">
        <div class="fields"><label>Score<select name="score" required><option value="">Choose</option>${scoreOptions}</select></label>
        <label>Main gap to fix<select name="gap" required><option value="">Choose</option>${gapOptions}</select></label></div>
        <label for="revision" class="answer-label">Rewrite one sentence</label>
        <p class="hint">${h(q.repair || gaps[r.gap] || 'Pick the sentence that would make the greatest difference to the answer. Rewrite it using the marking guide.')}</p>
        <textarea class="revision" id="revision" name="revision" maxlength="10000" data-field="revision" placeholder="Write the stronger sentence here">${h(r.revision)}</textarea>
        <label for="mark-note" class="answer-label">What cost you a mark? <span class="hint">(optional)</span></label>
        <textarea class="revision" id="mark-note" name="note" maxlength="10000" data-field="note" placeholder="Describe one specific change you would make next time">${h(r.note)}</textarea>
        <div class="actions"><button class="btn primary" type="submit">${scored(q.id) ? 'Update self-mark' : 'Save self-mark'}</button>
        ${r.reviewOn && !r.reviewDone ? '<button class="btn" type="button" data-action="complete-review">Mark review complete</button>' : ''}</div>
        ${r.reviewOn && !r.reviewDone ? `<p class="hint question-context">Review due ${h(r.reviewOn)} Sydney time.</p>` : ''}
      </form>
    </section>`;
  }
  function renderQuestion(q) {
    const r = getRecord(q.id);
    const isLocked = locked(r);
    const external = q.paper ? `<div class="archive-note">
      <p>${h(q.prompt)} Open the paper for the full wording and stimulus.</p>
      ${q.missing ? `<p class="question-context">${h(q.missing)}</p>` : ''}
      <div class="actions question-context">${link('Question in paper',q.paper + (q.page ? '#page=' + q.page : ''),'btn')}${q.stimulusPage ? link('Stimulus booklet',q.paper + '#page=' + q.stimulusPage,'btn') : ''}</div></div>` : '';
    return `<article class="card study-card">
        <div class="card-header"><div><p class="eyebrow">${h(classFor(q))} · ${h(q.form)}</p><h2>${h(q.title)}</h2></div>
        <div class="actions"><span class="pill">${q.marks} ${q.kind === 'Thesis' ? 'practice points' : 'marks'}</span><span class="skill-label">${h(q.focus)}</span></div></div>
        ${q.paper ? external : `<p class="question">${h(q.prompt)}</p>`}
        ${renderStimuli(q)}
        ${q.mockId ? '' : timerRow(q.id,q.minutes)}
        <label class="answer-label" for="answer">${isLocked ? 'Your first answer' : q.kind === 'Thesis' ? 'Your thesis' : 'Your answer'}</label>
        <textarea id="answer" maxlength="24000" data-field="draft" ${isLocked ? 'readonly' : ''} placeholder="${q.kind === 'Thesis' ? 'Answer the question in one or two sentences, then add any requested claims.' : 'Begin with a direct answer to the question.'}">${h(isLocked ? r.firstDraft : r.draft)}</textarea>
        <div class="editor-bar"><span class="hint"><span id="word-count">${wordCount(isLocked ? r.firstDraft : r.draft || '')}</span> words · <span id="save-indicator"${persistenceError ? ' class="form-error"' : ''}>${persistenceError ? 'Browser storage unavailable. Export a backup in Progress.' : 'Saved in this browser'}</span></span>
        <div class="actions">${isLocked ? '' : '<button class="btn primary" data-action="open-marking">Finish and self-mark</button>'}
        <button class="btn" data-action="copy-answer">Copy for ChatGPT</button></div></div>
        ${isLocked ? renderMarking(q,r) : ''}
      </article>`;
  }

  function renderToday() {
    const q = today();
    activeQuestion = q;
    const marked = q && scored(q.id);
    return `<section class="hero"><div><p class="eyebrow">${h(readableDate.format(new Date()))} · Sydney</p>
    <h1>Daily English practice</h1><p>Write a response, mark it against the criteria and rewrite the sentence that needs the most work.</p>
    <div class="actions hero-actions">${link('Find a question','#bank','btn')}${link('Open the mock library','#mocks','btn')}</div></div>
    <div class="hero-stat"><strong>${shortCount()} / ${shortDrills.length}</strong><span>short-answer drills marked</span>
    <p class="hint">${thesisDrills.length} thesis drills · ${mockPapers.length} mock papers</p></div></section>
    ${marked ? `<div class="archive-note"><strong>Today’s practice is marked.</strong> The next question is ready on the next Sydney day. ${link('Practise another question','#bank')}</div>` : ''}
    <div class="two-columns">${q ? renderQuestion(q) : `<section class="card"><h2 class="card-heading">Track complete</h2><p>Switch tracks, revisit an answer or try a full paper.</p><div class="actions question-context">${link('Open review queue','#progress','btn primary')}${link('Choose a mock','#mocks','btn')}</div></section>`}${sidePlan(q)}</div>`;
  }

  function renderPractice(q) {
    activeQuestion = q;
    const paper = paperById.get(q.mockId);
    const next = paper?.items.find(item => item.id!==q.id && locked(getRecord(item.id)) && !scored(item.id));
    return heading(paper ? paper.title : 'Question bank',q.kind === 'Thesis' ? 'Thesis practice' : 'Short-answer practice') +
      `<div class="two-columns">${renderQuestion(q)}<aside class="side stacked"><section class="card">
        <h3 class="card-heading">Before you write</h3><p class="hint">${q.kind === 'Thesis' ? 'Give a judgement that the next two paragraphs could prove with different moments.' : 'Underline the verb and the precise idea to explain. Choose evidence that lets you show how the text creates that meaning.'}</p>
        <div class="actions question-context">${link(paper ? 'Back to the paper' : 'Back to question bank',paper ? paperHref(paper) : '#bank','btn small')}${next ? link('Mark next answer',practise(next.id),'btn small primary') : ''}${link('Skills guide','#skills','btn small')}</div>
      </section>${paper && !state.paperSubmissions[paper.id] && state.timers[timerId(paper)] ? `<section class="card"><h3 class="card-heading">Section timer</h3>${timerRow(timerId(paper),45,'Start 45-minute timer')}</section>` : ''}</aside></div>`;
  }
  const paperHref = paper => '#mock/'+paper.id;
  function paperScore(paper) {
    const marked = paper.items.filter(q => scored(q.id));
    return {points:marked.reduce((sum,q) => sum+getRecord(q.id).score,0),count:marked.length};
  }
  function renderMocks() {
    return heading('Paper 1 Section I','Mock library','Eight complete unseen sections worth 20 marks each. Open a paper, read the stimulus booklet, and write all your answers in one workspace.') +
      `<p class="archive-note">NESA’s 2027 specification has five or six questions in Section I. These practice papers follow that structure. The two stretch papers finish with a longer 7- or 8-mark response.</p>
      <div class="mock-grid">${mockPapers.map((paper,i) => {
        const score = paperScore(paper);
        const done = score.count===paper.items.length;
        const started = state.paperSubmissions[paper.id] || paper.items.some(q => getRecord(q.id).draft?.trim());
        const action = done ? 'Review paper' : state.paperSubmissions[paper.id] ? 'Mark paper' : started ? 'Resume paper' : 'Open paper';
        return `<section class="card mock-tile"><div class="card-header"><div><p class="eyebrow">Paper ${i+1}</p><h2>${h(paper.title)}</h2></div>
        ${paper.stretch ? '<span class="skill-label">Stretch</span>' : ''}</div><p>${h(paper.description)}</p>
        <p class="hint paper-meta">${paper.items.length} questions · 20 marks · ${paper.items.map(q => q.marks).join(' / ')}</p>
        <div class="actions">${link(action,paperHref(paper),'btn primary')}${score.count ? `<span class="hint">${score.points}/20 · ${score.count}/${paper.items.length} marked</span>` : ''}</div></section>`;
      }).join('')}</div>`;
  }
  function renderMock(paper) {
    activePaper = paper;
    const {items} = paper;
    const score = paperScore(paper);
    const submitted = Boolean(state.paperSubmissions[paper.id]);
    const stimuli = [...new Map(items.flatMap(q => q.stimuli).map(s => [s.title,s])).values()];
    const next = items.find(q => !scored(q.id));
    const sectionStatus = submitted ? 'Submitted · '+score.count+'/'+items.length+' questions marked' : 'Read the booklet before starting the optional writing timer.';
    return heading('Paper 1 Section I',paper.title,paper.description) +
      `<div class="mock-workspace">
        <section class="card paper-toolbar"><div><div class="actions">${link('All mock papers','#mocks','btn small')}
        <button class="btn small" data-action="print-paper">Print paper</button><span class="pill">20 marks</span></div>
        <p class="hint question-context">${h(sectionStatus)}</p></div>
        ${submitted ? `<div class="paper-total"><strong>${score.points} / 20</strong><span>${score.count===items.length ? 'Final self-mark' : 'Marks recorded so far'}</span></div>` : timerRow(timerId(paper),45,'Start 45-minute timer')}</section>
        ${submitted ? `<section class="card paper-marking"><div class="card-header"><div><h2>Mark your answers</h2><p class="hint">Use each question’s guide and model to record a score. The total updates as you go.</p></div>
        ${next ? link('Mark next answer',practise(next.id),'btn primary') : ''}</div>
        <ol class="rows">${items.map((q,i)=>itemRow(q,`Q${i+1} · ${q.title}`)).join('')}</ol></section>` : ''}
        <section class="card paper-stimuli"><details class="booklet"${submitted?'':' open'}><summary>Stimulus booklet · ${stimuli.length} texts</summary>
        ${stimuli.map((stimulus,index) => `<div id="paper-text-${index+1}"><p class="eyebrow text-id">Text ${index+1}</p>${renderStimuli({stimuli:[stimulus]},false)}</div>`).join('')}</details></section>
        <section class="stacked paper-questions${submitted?' print-only':''}" aria-label="Answer booklet">
        ${items.map((q,i) => {
          const r = getRecord(q.id);
          const textIds = q.stimuli.map(stimulus => stimuli.indexOf(stimulus)+1).join(', ');
          return `<article class="card paper-item"><div class="card-header"><div><p class="eyebrow">Question ${i+1} · ${q.stimuli.length===1?'Text':'Texts'} ${h(textIds)}</p>
          <h2>${h(q.title)}</h2></div><span class="pill">${q.marks} marks</span></div>
          <p class="question">${h(q.prompt)}</p>
          <label class="answer-label screen-only" for="mock-${h(q.id)}">${locked(r)?'First answer':'Your answer'}</label>
          <textarea id="mock-${h(q.id)}" class="mock-answer screen-only" data-field="draft" data-question-id="${h(q.id)}" maxlength="24000" ${locked(r)?'readonly':''} placeholder="Write your answer for Question ${i+1}">${h(r.firstDraft ?? r.draft)}</textarea><div class="print-lines" aria-hidden="true"></div>
          ${locked(r) && !submitted ? `<p class="hint">First answer already saved. ${link('Open this answer',practise(q.id))}</p>` : ''}
          </article>`;
        }).join('')}</section>
        ${submitted ? '' : `<section class="card paper-submit"><div>
        <h3>Finish the paper</h3><p class="hint">Drafts save as you type. Finishing locks the first answers and records zero marks for blank responses.</p></div>
        <button class="btn primary" data-action="submit-paper">Finish and open marking</button></section>`}
      </div>`;
  }
  function submitPaper(paper) {
    const hasAnswer = paper.items.some(q => (getRecord(q.id).firstDraft || getRecord(q.id).draft)?.trim());
    if (!hasAnswer) { toast('Write an answer before finishing the paper.'); return; }
    const day = sydneyKey();
    for (const q of paper.items) {
      const r = getRecord(q.id);
      if (locked(r)) continue;
      const firstDraft = (r.draft || '').trim();
      state.records[q.id] = firstDraft ? {...r,firstDraft} : {...r,firstDraft,score:0,
        gap:'Timing or clarity',scoredAt:day,reviewOn:addDays(day,2)};
    }
    state.paperSubmissions[paper.id] = day;
    const timer = state.timers[timerId(paper)];
    if (timer) timer.stoppedAt = Date.now();
    persist();
    render({resetScroll:true,focus:true});
    toast('Paper finished. Open the next answer to self-mark.');
  }
  function itemRow(q,label = q.title) {
    const r = getRecord(q.id);
    return `<li class="row"><div><h3>${link(label,practise(q.id))}</h3>
      <span class="meta">${h(classFor(q))} · ${h(q.form)} · ${h(q.focus)}${q.missing ? ' · stimulus partly withheld' : ''}</span></div>
      <div class="actions">${scored(q.id) ? `<span class="pill">${r.score} / ${q.marks}</span>` : `<span class="hint">${q.marks} ${q.kind === 'Thesis' ? 'pts' : 'marks'}</span>`}
      ${link(scored(q.id) ? 'Review' : locked(r) ? 'Mark' : r.draft ? 'Resume' : 'Open',practise(q.id),'btn small')}</div></li>`;
  }
  const option = (value,label,selected) => `<option value="${h(value)}"${value === selected ? ' selected' : ''}>${h(label)}</option>`;

  const markChoices = [2,3,4,5,6,7,8];
  const statuses = {'':'Any status',new:'Unstarted',draft:'In progress',marked:'Marked'};
  function renderBank() {
    const questions = allQuestions();
    const sources = [...new Set(questions.map(classFor))];
    const forms = [...new Set(questions.map(q => q.form))].sort();
    const focuses = [...new Set(questions.map(q => q.focus))].sort();
    return heading('Practice archive','Question bank','Choose a question by mark value, text form or skill. Your first answer, revision and self-mark are saved separately.') +
      `<section class="card"><div class="actions">${link('Mock library','#mocks','btn')}${link('Add a school question','#custom','btn')}${link('More trial-paper collections','#resources','btn')}</div>
      <div class="quick-filter" aria-label="Quick mark filters">${['',...markChoices.map(String)].map(value => `<button class="btn small" data-action="filter-marks" data-value="${value}" aria-pressed="${filters.marks===value}">${value?value+' marks':'All marks'}</button>`).join('')}</div>
      <form id="bank-filters" class="filters" role="search">
      <label class="search-field">Search <input name="search" type="search" value="${h(filters.search)}" placeholder="Search topics, titles, years or question numbers"></label>
      <label>Source <select name="source">${option('','All sources',filters.source)}${sources.map(s => option(s,s,filters.source)).join('')}</select></label>
      <label>Text form <select name="form">${option('','All forms',filters.form)}${forms.map(f => option(f,f,filters.form)).join('')}</select></label>
      <label>Skill <select name="focus">${option('','All skills',filters.focus)}${focuses.map(f => option(f,f,filters.focus)).join('')}</select></label>
      <label>Marks or points <select name="marks">${option('','Any value',filters.marks)}${Array.from({length:10},(_,i)=>option(String(i+1),String(i+1),filters.marks)).join('')}</select></label>
      <label>Status <select name="status">${Object.entries(statuses).map(([value,label])=>option(value,label,filters.status)).join('')}</select></label>
      </form><div id="bank-results"></div></section>`;
  }
  function bankResults() {
    const root = document.getElementById('bank-results');
    if (!root) return;
    const terms = filters.search.toLowerCase().trim().split(/\s+/u).filter(Boolean);
    const found = allQuestions().filter(q => {
      if (filters.source && filters.source!==classFor(q)) return false;
      if (filters.form && filters.form!==q.form) return false;
      if (filters.focus && filters.focus!==q.focus) return false;
      if (filters.marks && Number(filters.marks)!==q.marks) return false;
      const record = getRecord(q.id);
      const level = scored(q.id) ? 'marked' : record.draft || locked(record) ? 'draft' : 'new';
      if (filters.status && filters.status!==level) return false;
      const haystack = [q.title,q.form,q.focus,q.prompt,q.kind,q.marks+' marks',classFor(q)].join(' ').toLowerCase();
      return terms.every(term => haystack.includes(term));
    });
    view.querySelectorAll('[data-action="filter-marks"]').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.value===filters.marks)));
    const visible = found.slice(0,bankLimit);
    root.innerHTML = `<p class="result-line" role="status">${found.length} ${found.length===1?'question':'questions'}${found.length>visible.length?' · showing '+visible.length:''}</p>
      ${visible.length ? `<ul class="rows">${visible.map(q => itemRow(q)).join('')}</ul>` : '<p>Try a different search or clear a filter.</p>'}
      <div class="actions question-context">${found.length>visible.length?'<button class="btn" data-action="more-questions">Show more questions</button>':''}
      ${Object.values(filters).some(Boolean)?'<button class="btn" data-action="clear-filters">Clear filters</button>':''}</div>`;
  }
  function renderCustom() {
    return heading('School practice','Add a question','Add an upcoming assessment or worksheet question. Your copy stays with your other local drafts and scores.') +
      `<section class="card"><form id="custom-form">
        <label for="custom-title" class="answer-label">Title or paper and question number</label><input id="custom-title" name="title" required maxlength="100" placeholder="School practice Q2">
        <div class="fields"><label>Maximum score<input type="number" name="marks" min="1" max="10" value="4" required></label>
          <label>Practice type<select name="kind"><option>Short answer</option><option>Thesis</option></select></label></div><p class="hint">Thesis drills use a four-point scoring guide.</p>
        <label for="custom-prompt" class="answer-label">Question</label><textarea id="custom-prompt" name="prompt" required maxlength="3000"></textarea>
        <label for="custom-stimulus" class="answer-label">Stimulus or image description <span class="hint">(optional)</span></label><textarea id="custom-stimulus" name="stimulus" maxlength="18000"></textarea>
        <div class="actions"><button class="btn primary" type="submit">Save and open</button>${link('Cancel','#bank','btn')}</div>
      </form></section>`;
  }
  function customQuestion(q) {
    return {id:q.id, kind:q.kind, title:q.title.slice(0,100), prompt:q.prompt, marks:q.marks,
      stimulusText:q.stimulusText, source:'My school questions', focus:q.kind === 'Thesis' ? 'Thesis judgement' : 'Question focus',
      form:q.kind === 'Thesis' ? 'Prescribed text' : 'Your own stimulus', minutes:q.kind === 'Thesis' ? 4 : 2*q.marks,
      stimuli:q.stimulusText ? [{title:'Your stimulus',form:'Practice text',body:q.stimulusText}] : []};
  }
  function renderSkills() {
    return heading('Answering and analysing','Skills','Use the worked examples, then test the same move on an unseen text or a new thesis question.') +
      `<div class="skills-grid">${lessons.skills.map(lesson => `<section class="card lesson">
        <h2 class="card-heading">${h(lesson.title)}</h2><p>${h(lesson.intro)}</p>
        ${lesson.steps ? `<ol class="bullets">${lesson.steps.map(step => `<li>${h(step)}</li>`).join('')}</ol>` : ''}
        ${lesson.example ? `<div class="example">${h(lesson.example)}</div>` : ''}
        ${lesson.end ? `<p class="hint">${h(lesson.end)}</p>` : ''}
        ${lesson.links?.length ? `<div class="actions">${lesson.links.map(([name,href]) => link(name,href,'btn small')).join('')}</div>` : ''}
      </section>`).join('')}</div>`;
  }
  function resourceCards(group) {
    return `<section class="resource-section"><h2>${h(group.title)}</h2><div class="resource-grid">
      ${group.cards.map(card => `<article class="card resource"><h3>${h(card.title)}</h3><p>${h(card.description)}</p>
      ${card.links?.length ? `<div class="actions">${card.links.map(([name,href]) => link(name,href,'btn small')).join('')}</div>` : ''}</article>`).join('')}
      </div></section>`;
  }
  function resourcesPage() {
    const groupCards = lessons.resources.map(resourceCards).join('');
    const resourceList = `<section class="resource-section"><h2>My class links</h2><div class="card">
      <p class="hint">Save links to your own slides, notes or paper folders in this browser.</p>
      ${state.resources.length ? `<ul class="rows question-context">${state.resources.map((item,i)=>`<li class="row"><div>${link(item.title,item.url)}</div><button class="btn small" data-action="remove-resource" data-index="${i}" aria-label="Remove ${h(item.title)}">Remove</button></li>`).join('')}</ul>` : ''}
      <details><summary>Add a class link</summary><form id="resource-form">
      <label for="resource-title" class="answer-label">Name</label><input id="resource-title" name="title" required maxlength="100">
      <label for="resource-url" class="answer-label">HTTPS address</label><input id="resource-url" type="url" name="url" required maxlength="2048">
      <div class="actions question-context"><button class="btn primary" type="submit">Save link</button></div></form></details></div></section>`;
    const sections = Object.entries({'2019–2026 official papers':archive.packs.filter(p=>p.year>=2019),
      '2001–2018 Area of Study papers':archive.packs.filter(p=>p.year<2019)});
    return heading('HSC 2027 and class materials','Resources','Use the 2027 syllabus for exam format. Practise the reading and writing skills with official papers, trial indexes and your class resources.') +
      groupCards + resourceList + `<section class="resource-section"><h2>Year-by-year paper links</h2><div class="card">
      ${sections.map(([name,packs]) => `<details><summary>${h(name)}</summary><ul class="rows">${packs.map(p => `<li class="row">
      <div><h3>${p.year} Paper 1</h3><span class="meta">${h(p.note || (p.year >= 2019 ? 'Texts and human experiences · Section I' : 'Area of Study · Section I'))}</span></div>
      <div class="actions">${link(p.fileLabel || 'Paper',p.paper,'btn small')}${p.guide ? link('Marking guide',p.guide,'btn small') : ''}${p.pack ? link('Exam pack',p.pack,'btn small') : ''}</div></li>`).join('')}</ul></details>`).join('')}
      <p class="hint question-context">Some publishers withhold stimulus extracts. The paper and marking criteria can still be useful. Check the exam pack or a class copy before doing a question with missing material.</p></div></section>`;
  }
  function validResource(value) {
    if (typeof value!=='string' || value.length>2048) return false;
    try {
      const url = new URL(value);
      return url.protocol==='https:' && !url.username && !url.password;
    } catch { return false; }
  }
  function renderProgress() {
    const completed = allQuestions().filter(q => scored(q.id)).sort((a,b) => (getRecord(b.id).scoredAt || '').localeCompare(getRecord(a.id).scoredAt || ''));
    const short = completed.filter(q => q.kind === 'Short answer');
    const won = short.reduce((n,q) => n+getRecord(q.id).score,0);
    const possible = short.reduce((n,q) => n+q.marks,0);
    const due = dueQuestions();
    const counts = Object.keys(gaps).filter(gap => gap !== 'No clear gap').map(gap => [gap,completed.filter(q=>getRecord(q.id).gap===gap && getRecord(q.id).score < q.marks).length]).filter(([,count])=>count).sort((a,b)=>b[1]-a[1]);
    const flagged = counts[0];
    const byMark = markChoices.map(value => {
      const marked = short.filter(q => q.marks===value);
      const points = marked.reduce((n,q)=>n+getRecord(q.id).score,0);
      return [value,marked.length,marked.length ? Math.round(100*points/(value*marked.length))+'%' : '—'];
    });
    const finishedMocks = mockPapers.filter(p=>paperScore(p).count===p.items.length).length;
    const tile = (number,title) => `<div class="tile"><strong>${h(number)}</strong><span>${h(title)}</span></div>`;
    return heading('Drafts and reviews','Progress','Track first attempts, check recurring gaps and keep a record of your revisions.') +
      `<div class="tiles">${tile(shortCount()+' / '+shortDrills.length,'Short-answer drills marked')}${tile(possible ? Math.round(won/possible*100)+'%' : '—','Short-answer self-marks')}${tile(finishedMocks+' / '+mockPapers.length,'Mock papers marked')}</div>
      <div class="two-columns"><div class="stacked">
      <section class="card"><h2 class="card-heading">Scores by mark value</h2>
      <table class="score-table"><thead><tr><th scope="col">Question value</th><th scope="col">Marked</th><th scope="col">Average</th></tr></thead>
      <tbody>${byMark.map(([value,count,average])=>`<tr><th scope="row">${value} marks</th><td>${count}</td><td>${average}</td></tr>`).join('')}</tbody></table></section>
      <section class="card"><h2 class="card-heading">Practice log</h2>
      ${completed.length ? `<ul class="rows">${completed.map(q => {
        const r = getRecord(q.id);
        return `<li class="row"><div><h3>${link(q.title,practise(q.id))}</h3><span class="meta">${h(r.scoredAt)} · ${h(r.gap || 'Self-marked')}${r.revision?.trim() ? ' · revised' : ''}</span></div><span class="pill">${r.score} / ${q.marks}</span></li>`;
      }).join('')}</ul>` : `<p>Your saved self-marks will appear here. ${link('Open today’s question','#today')}</p>`}
      </section>
      <section class="card"><h2 class="card-heading">Due for review</h2>${due.length ? `<ul class="rows">${due.map(q => itemRow(q)).join('')}</ul>` : '<p class="hint">A below-full-mark response comes back after two days. Re-read the question and write the repaired sentence from memory.</p>'}</section></div>
      <aside class="stacked side">
      <section class="card"><h3 class="card-heading">Most common gaps</h3>
      ${counts.length ? `<ul class="side-list">${counts.map(([gap,count]) => `<li>${h(gap)} <strong>${count}</strong></li>`).join('')}</ul><p class="hint">${h(gaps[flagged[0]])}</p>` : '<p class="hint">When you log a missed mark, the reason you select will appear here.</p>'}</section>
      <section class="card"><h3 class="card-heading">Your backup</h3><p class="hint">Export drafts and scores before changing browsers or devices. Import adds missing records and keeps any current record with the same question.</p>
      <div class="actions question-context"><button class="btn small" data-action="export">Export backup</button><button class="btn small" data-action="pick-import">Import backup</button><input id="import-file" type="file" accept=".json,application/json" hidden></div></section></aside></div>`;
  }
  function render({resetScroll = false, focus = false} = {}) {
    const hash = location.hash.slice(1);
    const [page,id] = hash.split('/');
    if (page === 'main') return;
    const route = page || 'today';
    activeQuestion = null;
    activePaper = null;
    let content;
    let nav = route;
    switch (route) {
      case 'practice': {
        const q = lookup(id);
        content = q ? renderPractice(q) : heading('Question bank','Question unavailable','Open the bank to choose another question.') + link('Question bank','#bank','btn');
        nav = q?.mockId ? 'mocks' : 'bank';
        break;
      }
      case 'mock': {
        const paper = id ? paperById.get(id) : mockPapers[0];
        content = paper ? renderMock(paper) : renderMocks();
        nav = 'mocks';
        break;
      }
      case 'mocks': content = renderMocks(); break;
      case 'custom': content = renderCustom(); nav = 'bank'; break;
      case 'bank': content = renderBank(); break;
      case 'skills': content = renderSkills(); break;
      case 'resources': content = resourcesPage(); break;
      case 'progress': content = renderProgress(); break;
      default: content = renderToday(); nav = 'today';
    }
    view.innerHTML = content;
    for (const a of document.querySelectorAll('[data-tab]')) {
      if (a.dataset.tab === nav) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }
    document.title = `${view.querySelector('h1')?.textContent || 'Practice'} | Paper One`;
    bankResults();
    updateTimers();
    if (resetScroll) window.scrollTo(0,0);
    if (focus) document.getElementById('main').focus({preventScroll:true});
  }
  function updateTimers() {
    for (const root of view.querySelectorAll('[data-timer-id]')) {
      const timer = state.timers[root.dataset.timerId];
      const label = root.querySelector('.timer');
      const start = root.querySelector('[data-action="start-timer"]');
      const total = timer ? timer.total : Number(start.dataset.minutes)*60;
      const seconds = timer ? Math.max(0,Math.min(total,Math.ceil((timer.end-(timer.stoppedAt ?? Date.now()))/1000))) : total;
      label.textContent = `${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;
      label.classList.toggle('done',seconds===0);
      const message = root.querySelector('[data-time-message]');
      if (seconds === 0 && message.textContent !== 'Time is up') {
        message.textContent = 'Time is up';
        toast('Time is up');
      }
    }
  }
  async function copyForChat(q) {
    const r = getRecord(q.id);
    const answer = (r.firstDraft || r.draft || '').trim();
    if (!answer) { toast('Write your answer first.'); document.getElementById('answer')?.focus(); return; }
    const parts = [
      'Please mark this HSC English Advanced 2027 practice response strictly.',
      `Task: ${q.title} | ${q.marks} ${q.kind === 'Thesis' ? 'practice points' : 'marks'}`,
      q.paper ? `Question topic: ${q.prompt}\nSource paper: ${q.paper}\nMarking guidelines: ${q.guide}\nUse the exact question ${q.number} and its stimulus and guide. If a source is inaccessible or a stimulus is withheld, tell me what I need to cross-check before you give a firm mark.` : `Question: ${q.prompt}`,
      ...q.stimuli.map((s,i) => `Text ${i+1} · ${s.title}\n${s.body || s.alt}`),
      `My first answer:\n${answer}`,
      Number.isInteger(r.score) ? `My self-mark: ${r.score}/${q.marks}${r.gap ? ' · ' + r.gap : ''}` : '',
      r.revision ? 'My revision:\n' + r.revision : '',
      r.note ? 'My reflection:\n' + r.note : '',
      'Give a score with a reason tied to the rubric. Quote the sentence that most needs work. Explain the missing reasoning, show one precise rewrite, and give me one follow-up drill.'
    ].filter(Boolean);
    const output = parts.join('\n\n');
    try {
      await navigator.clipboard.writeText(output);
      toast('Copied. Paste it into your ChatGPT conversation.');
    } catch {
      const copy = document.createElement('textarea');
      copy.setAttribute('aria-label','Text for ChatGPT');
      copy.setAttribute('readonly','');
      copy.className = 'revision question-context';
      copy.value = output;
      view.querySelector('.editor-bar').after(copy);
      copy.focus();
      copy.select();
      toast('Copy the selected text into ChatGPT.');
    }
  }
  function exportBackup() {
    const file = new Blob([JSON.stringify(state,null,2)],{type:'application/json'});
    const href = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = href;
    a.download = 'Paper_One_backup_' + sydneyKey() + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(href),1000);
    toast('Backup exported.');
  }
  async function importBackup(file) {
    if (!file) return;
    try {
      if (file.size > 8000000) throw Error('This file is larger than a practice backup.');
      const incoming = cleanState(JSON.parse(await file.text()));
      const customIds = new Set(state.custom.map(q => q.id));
      state.custom = [...state.custom,...incoming.custom.filter(q=>!customIds.has(q.id))];
      state.records = {...incoming.records,...state.records};
      state.paperSubmissions = {...incoming.paperSubmissions,...state.paperSubmissions};
      state.resources = [...new Map([...incoming.resources,...state.resources].map(item=>[item.url,item])).values()].slice(0,100);
      persist();
      render();
      toast(persistenceError ? 'Imported for this session. Browser storage is unavailable.' : 'Backup imported.');
    } catch {
      toast('Could not import this file. Select a Paper One backup.');
    }
  }
  view.addEventListener('input',event => {
    const input = event.target;
    if (input.form?.id === 'bank-filters') {
      filters[input.name] = input.value;
      bankLimit = 32;
      bankResults();
      return;
    }
    if (input.dataset.field && !input.readOnly) {
      const questionId = activeQuestion?.id || input.dataset.questionId;
      if (!questionId) return;
      updateRecord(questionId,{[input.dataset.field]:input.value});
      const count = document.getElementById('word-count');
      if (input.dataset.field==='draft' && count) count.textContent = wordCount(input.value);
    }
  });
  view.addEventListener('change',event => {
    if (event.target.id === 'import-file') void importBackup(event.target.files[0]);
    if (event.target.id === 'daily-track' && Object.hasOwn(tracks,event.target.value)) {
      state.track = event.target.value;
      persist();
      render();
      document.getElementById('daily-track')?.focus({preventScroll:true});
    }
    if (event.target.form?.id === 'custom-form' && event.target.name === 'kind') {
      const marks = event.target.form.elements.marks;
      marks.readOnly = event.target.value === 'Thesis';
      if (marks.readOnly) marks.value = '4';
    }
  });
  view.addEventListener('submit',event => {
    event.preventDefault();
    const form = event.target;
    if (form.id === 'mark-form' && activeQuestion) {
      const q = activeQuestion;
      const data = new FormData(form);
      const score = Number(data.get('score'));
      if (!data.get('score') || !Number.isInteger(score) || score < 0 || score > q.marks || !Object.hasOwn(gaps,data.get('gap'))) return;
      const original = getRecord(q.id);
      if (!original.firstDraft && score!==0) return;
      const date = sydneyKey();
      updateRecord(q.id,{score,gap:data.get('gap'),revision:data.get('revision'),note:data.get('note'),
        scoredAt:original.scoredAt || date,reviewOn:score < q.marks ? original.reviewOn || addDays(date,2) : null});
      render();
      document.querySelector('#mark-title')?.focus({preventScroll:true});
      toast(persistenceError ? 'Mark available in this session. Export a backup.' : `Saved ${score}/${q.marks}.`);
    }
    if (form.id === 'resource-form') {
      const data = new FormData(form);
      const title = String(data.get('title') || '').trim();
      const url = String(data.get('url') || '').trim();
      if (!title || !validResource(url)) { toast('Enter a name and a valid HTTPS link.'); return; }
      if (state.resources.length>=100) { toast('This browser has 100 class links.'); return; }
      const existing = state.resources.find(item => item.url===url);
      if (existing) existing.title=title;
      else state.resources.push({title,url});
      persist();
      render();
      toast('Class link saved.');
    }
    if (form.id === 'custom-form') {
      const data = new FormData(form);
      const title = String(data.get('title')).trim();
      const prompt = String(data.get('prompt')).trim();
      const marks = data.get('kind')==='Thesis' ? 4 : Number(data.get('marks'));
      if (!title || !prompt || !Number.isInteger(marks) || marks < 1 || marks > 10) {
        toast('Add a title, question and valid score.');
        return;
      }
      if (state.custom.length >= 200) { toast('This browser has 200 custom questions. Export your practice backup.'); return; }
      const id = 'custom-' + (globalThis.crypto?.randomUUID?.() || Date.now().toString(36));
      state.custom.push(customQuestion({id,title,prompt,marks,kind:data.get('kind'),stimulusText:data.get('stimulus').trim()}));
      persist();
      location.hash = practise(id);
    }
  });
  view.addEventListener('click',event => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    const q = activeQuestion;
    if (action === 'filter-marks') {
      filters.marks = button.dataset.value;
      document.querySelector('#bank-filters select[name="marks"]').value = filters.marks;
      bankLimit = 32;
      bankResults();
    }
    if (action === 'more-questions') {
      const previous = bankLimit;
      bankLimit += 32;
      bankResults();
      document.querySelectorAll('#bank-results .row h3 a')[previous]?.focus();
    }
    if (action === 'clear-filters') {
      filters = {search:'',source:'',form:'',marks:'',focus:'',status:''};
      bankLimit = 32;
      render();
      document.querySelector('#bank-filters input')?.focus();
    }
    if (action === 'submit-paper' && activePaper) submitPaper(activePaper);
    if (action === 'print-paper' && activePaper) {
      const booklet = view.querySelector('.booklet');
      if (booklet) booklet.open=true;
      window.print();
    }
    if (action === 'remove-resource') {
      const index = Number(button.dataset.index);
      if (Number.isInteger(index) && index>=0 && index<state.resources.length) {
        state.resources.splice(index,1);
        persist();
        render();
        toast('Class link removed.');
      }
    }
    if (action === 'start-timer') {
      const total = Number(button.dataset.minutes)*60;
      state.timers[button.dataset.id] = {end:Date.now()+total*1000,total};
      persist();
      button.disabled = true;
      button.parentElement.querySelector('[data-action="reset-timer"]').hidden = false;
      updateTimers();
    }
    if (action === 'reset-timer') {
      delete state.timers[button.dataset.id];
      persist();
      button.parentElement.querySelector('[data-action="start-timer"]').disabled = false;
      button.parentElement.querySelector('[data-time-message]').textContent = '';
      button.hidden = true;
      updateTimers();
    }
    if (action === 'open-marking' && q) {
      const draft = (getRecord(q.id).draft || '').trim();
      if (!draft) { toast('Write an answer before opening the guide.'); document.getElementById('answer')?.focus(); return; }
      updateRecord(q.id,{firstDraft:draft});
      render();
      document.getElementById('mark-title')?.focus();
    }
    if (action === 'copy-answer' && q) void copyForChat(q);
    if (action === 'complete-review' && q) {
      if (!getRecord(q.id).revision?.trim()) { toast('Write the revised sentence first.'); document.getElementById('revision')?.focus(); return; }
      updateRecord(q.id,{reviewDone:sydneyKey()});
      render();
      document.querySelector('#mark-title')?.focus({preventScroll:true});
      toast('Review recorded.');
    }
    if (action === 'export') exportBackup();
    if (action === 'pick-import') document.getElementById('import-file').click();
  });
  document.querySelector('.skip').addEventListener('click',event => {
    event.preventDefault();
    document.getElementById('main').focus();
  });
  window.addEventListener('hashchange',() => render({resetScroll:true, focus:true}));
  state = readState();
  setInterval(updateTimers,500);
  render();
}());

