/**
 * Vefforritun 1 — V7: Todo í console
 * Öll föll eru birt á window til að hægt sé að kalla í þau úr console.
 */

/** Innihaldið: fylki af hlutum { text: string, finished: boolean } */
let todos = [];

/** Hjálparföll */
function isNonEmptyString(v) {
  return typeof v === 'string' && v.trim().length > 0;
}

function indexInRange(i) {
  return Number.isInteger(i) && i >= 0 && i < todos.length;
}

function printList() {
  if (todos.length === 0) {
    console.log('Verkefnalisti er tómur.');
    return;
  }
  console.log('——— Verkefnalisti ———');
  todos.forEach((item, i) => {
    console.log(`${i}: [${item.finished ? 'x' : ' '}] ${item.text}`);
  });
}

/**
 * Býr til nýtt verkefni ef inntak er löglegt.
 * @param {string} text
 * @returns {boolean} true ef bætt við, annars false
 */
function createTodoItem(text) {
  if (!isNonEmptyString(text)) {
    console.warn('createTodoItem(text): "text" verður að vera strengur með innihaldi.');
    alert?.('Texti verður að vera strengur með innihaldi.');
    return false;
  }

  const item = { text: text.trim(), finished: false };
  todos.push(item);
  console.log(`Bætti við: "${item.text}"`);
  return true;
}

/**
 * Sýnir allan verkefnalista í console.
 */
function list() {
  printList();
}

/**
 * Víxlar stöðu (klárað/óklárað) á verkefni í sæti "number".
 * Fyrsta verkefni er 0.
 * @param {number} number
 * @returns {boolean} true ef tókst, annars false
 */
function toggleFinished(number) {
  const idx = Number(number);

  if (!indexInRange(idx)) {
    console.warn(`toggleFinished(number): index ${number} er utan marka (0–${todos.length - 1}).`);
    return false;
  }

  todos[idx].finished = !todos[idx].finished;
  console.log(
    `Verkefni #${idx} er núna ${todos[idx].finished ? 'KLÁRAÐ' : 'ÓKLÁRAÐ'}: "${todos[idx].text}"`
  );
  return true;
}

/**
 * Sýnir tölfræði (fjölda kláraðra/ókláraðra) í console.
 * @returns {{total:number, finished:number, unfinished:number}}
 */
function stats() {
  const finished = todos.filter((t) => t.finished).length;
  const total = todos.length;
  const unfinished = total - finished;

  console.log('——— Tölfræði ———');
  console.log(`Samtals: ${total}`);
  console.log(`Kláruð: ${finished}`);
  console.log(`Ókláruð: ${unfinished}`);

  return { total, finished, unfinished };
}

/**
 * Eyðir öllum kláruðum verkefnum eftir confirm().
 * @returns {number} fjöldi verkefna sem var eytt
 */
function clear() {
  if (todos.length === 0) {
    console.log('Listi er tómur, ekkert að eyða.');
    return 0;
  }

  const hasFinished = todos.some((t) => t.finished);
  if (!hasFinished) {
    console.log('Engin kláruð verkefni til að eyða.');
    return 0;
  }

  const ok = typeof confirm === 'function'
    ? confirm('Eyða öllum KLÁRUÐUM verkefnum?')
    : true; // ef confirm er ekki til (t.d. í sumum umhverfum), bara halda áfram

  if (!ok) {
    console.log('Hætt við eyðingu.');
    return 0;
  }

  const before = todos.length;
  todos = todos.filter((t) => !t.finished);
  const removed = before - todos.length;
  console.log(`Eyddi ${removed} kláruðu verkefni/verkmum.`);
  return removed;
}

/**
 * Leiðbeint ferli: biður endurtekið um texta (prompt).
 * - Tómur strengur → alert og biðja aftur.
 * - Cancel → stöðva, kalla í list() og stats().
 */
function start() {
  while (true) {
    const input = typeof prompt === 'function'
      ? prompt('Sláðu inn texta fyrir NÝTT verkefni (Cancel til að hætta):')
      : null;

    if (input === null) {
      // Hætt
      list();
      stats();
      return;
    }

    if (!isNonEmptyString(input)) {
      alert?.('Verkefni verður að vera með texta.');
      continue;
    }

    createTodoItem(input.trim());
  }
}

/* Birtum allt á window svo hægt sé að kalla í það úr console */
window.todos = todos;
window.createTodoItem = createTodoItem;
window.list = list;
window.toggleFinished = toggleFinished;
window.stats = stats;
window.clear = clear;
window.start = start;
