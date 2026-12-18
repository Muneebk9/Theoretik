/* Checkpoint questions (fix list #30), rendered at build time from ```quiz blocks in section Markdown
   (remark-mol.js) and collected per chapter on /learn/<course>/<unit>/practice/.

   A ```quiz block is a YAML list of questions:

     - q: Which alkyl halide reacts fastest by S_{N}2?      question (HTML, **bold**, *italic*, x_{2}, x^{+})
       mol: |                                               optional drawing under the question (mol.js spec)
         ...
       choices:                                             2 to 5 choices, exactly one with ok: true
         - text: bromomethane                               text and/or a mol: | drawing
           ok: true
           why: Right. A methyl carbon is the least hindered.   shown when picked (wrong ones: what went wrong)
         - text: 2-bromo-2-methylpropane
           why: That's a 3° carbon: the back side is blocked.
       steps:                                               the worked solution, shown once it's answered
         - SN2 needs the nucleophile to reach the back of the C–X bond.
         - Fewer groups on that carbon = faster.

   Questions are numbered in order; progress is saved as "<unit>/<slug>/<n>" (src/lib/checkpoint.js).
   Without JavaScript each question still shows its choices and a "Show the answer" reveal. */
import yaml from 'js-yaml';
import { renderMol } from './mol.js';

const LETTERS = 'ABCDE';
export const fmt = (s) => String(s ?? '').trim()
  .replace(/(\w)'/g, '$1’')
  .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
  .replace(/(^|[^A-Za-z*])\*([^*\s][^*]*?)\*(?![A-Za-z])/g, '$1<i>$2</i>')
  .replace(/_\{([^}]*)\}/g, '<sub>$1</sub>')
  .replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>');
/* "Right. It has…" reads oddly once the answer is just shown: drop the "Right." */
export const unright = (h) => h.replace(/^Right[.:,]?\s*/, '').replace(/^[a-z]/, (c) => c.toUpperCase());
const strip = (s) => fmt(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
function hash(s) { let h = 5381; for (const c of s) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0; return h.toString(36); }
/* a drawing without its <figure> wrapper, so it can sit inside a label */
const svgOnly = (spec) => renderMol(spec).replace(/^<figure class="mol-fig">/, '').replace(/<figcaption>[\s\S]*<\/figcaption>/, '').replace(/<\/figure>$/, '');

export function parseQuiz(src, where = 'quiz') {
  let qs;
  try { qs = yaml.load(src); } catch (e) { throw new Error(`${where}: bad YAML in a quiz block: ${e.message}`); }
  if (!Array.isArray(qs) || !qs.length) throw new Error(`${where}: a quiz block must be a list of questions`);
  qs.forEach((q, i) => {
    const at = `${where}, question ${i + 1}`;
    if (!q || !q.q) throw new Error(`${at}: missing q:`);
    if (!Array.isArray(q.choices) || q.choices.length < 2 || q.choices.length > 5) throw new Error(`${at}: needs 2 to 5 choices`);
    const ok = q.choices.filter((c) => c && c.ok === true).length;
    if (ok !== 1) throw new Error(`${at}: exactly one choice needs ok: true (found ${ok})`);
    q.choices.forEach((c, j) => {
      if (!c.text && !c.mol) throw new Error(`${at}, choice ${LETTERS[j]}: needs text or mol`);
      if (!c.why) throw new Error(`${at}, choice ${LETTERS[j]}: needs why:`);
    });
    if (!Array.isArray(q.steps) || !q.steps.length) throw new Error(`${at}: needs steps:`);
  });
  return qs;
}

/* HTML for one ```quiz block. start = number of the first question (the practice page numbers across a chapter). */
export function renderQuiz(src, { where, start = 1, title = 'Checkpoint' } = {}) {
  const qs = parseQuiz(src, where);
  const body = qs.map((q, i) => {
    const n = i + 1, uid = `cp-${hash(q.q + n)}`, right = q.choices.findIndex((c) => c.ok === true);
    const choices = q.choices.map((c, j) => `<label class="cp-choice${c.mol ? ' has-mol' : ''}"><input type="radio" name="${uid}" value="${j}"><span class="cp-l" aria-hidden="true">${LETTERS[j]}</span><span class="cp-t">${c.text ? `<span>${fmt(c.text)}</span>` : ''}${c.mol ? svgOnly(c.mol) : ''}</span></label>`).join('');
    const whys = q.choices.map((c, j) => `<template class="cp-why" data-i="${j}">${fmt(c.why)}</template>`).join('');
    const rc = q.choices[right];
    const answer = `<p class="cp-answer">Answer: <b>${LETTERS[right]}</b>${rc.text ? `, ${fmt(rc.text)}` : ''}. ${unright(fmt(rc.why))}</p>`
      + `<p class="cp-how">Step by step</p><ol class="cp-steps">${q.steps.map((s) => `<li>${fmt(s)}</li>`).join('')}</ol>`;
    return `<div class="cp-q" data-qid="${n}" data-right="${right}" data-letters="${LETTERS.slice(0, q.choices.length)}">`
      + `<p class="cp-stem" id="${uid}-q"><span class="cp-n">${start + i}</span><span>${fmt(q.q)}</span></p>`
      + (q.mol ? renderMol(q.mol) : '')
      + `<fieldset class="cp-choices" aria-labelledby="${uid}-q">${choices}</fieldset>`
      + `<div class="cp-act" hidden><button type="button" class="cp-check" disabled>Check</button><button type="button" class="cp-show" hidden>Show the answer</button><button type="button" class="cp-again" hidden>Try again</button><span class="cp-last"></span></div>`
      + `<div class="cp-fb" aria-live="polite"></div>${whys}`
      + `<details class="reveal cp-reveal"><summary>Show the answer</summary><div class="cp-sol">${answer}</div></details></div>`;
  }).join('');
  return `<section class="cp" data-quiz aria-label="${esc(title || 'Practice questions')}">${title ? `<p class="cp-kicker">${esc(title)}</p>` : ''}${body}</section>`;
}

/* the ```quiz blocks of a section's raw Markdown, for the chapter practice page */
export function quizBlocks(md) {
  return [...String(md).matchAll(/^```quiz[^\n]*\n([\s\S]*?)^```/gm)].map((m) => m[1]);
}
/* the saved-answer keys of a section's questions, "<unit>/<slug>/<n>" */
export const quizKeys = (unit, slug, md) => quizBlocks(md).flatMap((b) => parseQuiz(b)).map((_, i) => `${unit}/${slug}/${i + 1}`);
export const quizCount = (md) => quizBlocks(md).reduce((n, b) => n + parseQuiz(b).length, 0);
export { strip as quizText };
