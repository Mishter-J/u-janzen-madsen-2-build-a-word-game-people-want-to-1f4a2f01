'use strict';

/* Lettercurrent — wake-chaining word game.
   Build words from the rack; the last letter of an accepted word becomes
   the wake, and starting the next word with it earns a bonus. */

const LETTER_POINTS = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1,
  M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4,
  X: 8, Y: 4, Z: 10
};
const VOWELS = ['A', 'E', 'I', 'O', 'U'];
const WAKE_BONUS = 10;
const HINT_COST = 5;

const el = {};
[
  'totalScore', 'roundLabel', 'roundTitle', 'roundGoal', 'targetScore',
  'startScreen', 'startButton', 'gameScreen', 'wakeLetter', 'currentLabel',
  'submissionsLeft', 'roundScore', 'progressBar', 'currentWord', 'wordHint',
  'rack', 'submitButton', 'clearButton', 'shuffleButton', 'hintButton',
  'feedback', 'endScreen', 'finalTitle', 'finalSummary', 'finalScore',
  'bestWord', 'roundsCleared', 'againButton', 'foundWords'
].forEach((id) => { el[id] = document.getElementById(id); });

const rounds = window.LETTERCURRENT_ROUNDS;
const dictionary = window.LETTERCURRENT_WORDS;

let roundIndex = 0;
let completedScore = 0;
let roundScore = 0;
let submissionsLeft = 0;
let wake = '—';
let tiles = [];
let word = [];
let wildUsed = false;
let found = [];
let best = { word: '—', score: 0 };
let clearedCount = 0;
let playing = false;

function round() {
  return rounds[roundIndex];
}

function totalScore() {
  return completedScore + roundScore;
}

function setFeedback(text, kind) {
  el.feedback.textContent = text;
  el.feedback.className = 'feedback' + (kind ? ' ' + kind : '');
}

function buildTiles() {
  tiles = round().rack.map((letter) => ({ letter, wild: false, used: false }));
  tiles.push({ letter: '✦', wild: true, used: false });
}

function renderRack() {
  el.rack.innerHTML = '';
  let wakeMarked = false;
  tiles.forEach((tile, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'tile';
    if (tile.wild) button.classList.add('wild');
    if (tile.used) button.classList.add('used');
    if (!tile.wild && !tile.used && tile.letter === wake && !wakeMarked) {
      button.classList.add('wake');
      wakeMarked = true;
    }
    const points = tile.wild ? 'wild' : String(LETTER_POINTS[tile.letter] || 1);
    button.innerHTML = tile.letter + '<small>' + points + '</small>';
    button.setAttribute('aria-label', tile.wild ? 'Wild vowel tile' : 'Letter ' + tile.letter);
    button.addEventListener('click', () => toggleTile(index));
    el.rack.appendChild(button);
  });
}

function wordText() {
  return word.map((entry) => entry.letter).join('');
}

function renderWord() {
  const text = wordText();
  el.currentWord.textContent = text || 'Build a word';
  if (!text) {
    el.wordHint.textContent = 'Use rack letters. Start with the wake letter for a bonus.';
  } else if (text[0] === wake) {
    el.wordHint.textContent = 'Wake start: +' + WAKE_BONUS + ' if this word is accepted.';
  } else {
    el.wordHint.textContent = 'Start with ' + wake + ' to keep the wake bonus.';
  }
}

function renderStatus() {
  el.totalScore.textContent = String(totalScore());
  el.roundLabel.textContent = playing ? 'Round ' + (roundIndex + 1) + ' of ' + rounds.length : 'Ready';
  el.wakeLetter.textContent = wake;
  el.currentLabel.textContent = round().currentLabel;
  el.submissionsLeft.textContent = String(submissionsLeft);
  el.roundScore.textContent = String(roundScore);
  const pct = Math.min(100, Math.round((roundScore / round().target) * 100));
  el.progressBar.style.width = pct + '%';
}

function renderFound() {
  el.foundWords.innerHTML = '';
  if (found.length === 0) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = 'No words yet. Your chain will appear here.';
    el.foundWords.appendChild(li);
    return;
  }
  found.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item.word.toUpperCase() + ' ';
    const small = document.createElement('small');
    small.textContent = '+' + item.score + ' · wake ' + item.wake;
    li.appendChild(small);
    el.foundWords.appendChild(li);
  });
}

function render() {
  renderRack();
  renderWord();
  renderStatus();
  renderFound();
}

function toggleTile(index) {
  if (!playing) return;
  const tile = tiles[index];
  const at = word.findIndex((entry) => entry.tile === index);
  if (at >= 0) {
    word.splice(at, 1);
    tile.used = false;
  } else {
    if (tile.wild && wildUsed) {
      setFeedback('The wild vowel is already spent this round.', 'bad');
      return;
    }
    tile.used = true;
    word.push({ tile: index, letter: tile.letter, wild: tile.wild });
  }
  render();
}

function typeLetter(letter) {
  if (!playing) return;
  const index = tiles.findIndex((tile) => !tile.used && !tile.wild && tile.letter === letter);
  if (index >= 0) {
    toggleTile(index);
    return;
  }
  const wildIndex = tiles.findIndex((tile) => tile.wild && !tile.used);
  if (VOWELS.includes(letter) && wildIndex >= 0 && !wildUsed) {
    tiles[wildIndex].used = true;
    word.push({ tile: wildIndex, letter, wild: true });
    render();
    return;
  }
  setFeedback('No free ' + letter + ' tile in the rack.', 'bad');
}

function removeLast() {
  const entry = word.pop();
  if (entry) tiles[entry.tile].used = false;
  render();
}

function clearWord() {
  word.forEach((entry) => { tiles[entry.tile].used = false; });
  word = [];
  render();
}

function resolveWord() {
  const wildAt = word.findIndex((entry) => entry.letter === '✦');
  if (wildAt < 0) return wordText().toLowerCase();
  for (const vowel of VOWELS) {
    const letters = word.map((entry, i) => (i === wildAt ? vowel : entry.letter));
    const candidate = letters.join('').toLowerCase();
    if (dictionary.has(candidate)) return candidate;
  }
  return null;
}

function currentBonus(resolved) {
  const upper = resolved.toUpperCase();
  switch (round().currentKind) {
    case 'startsConsonant':
      return VOWELS.includes(upper[0]) ? 0 : 4;
    case 'endsVowel':
      return VOWELS.includes(upper[upper.length - 1]) ? 8 : 0;
    case 'containsAr':
      return resolved.includes('ar') ? 8 : 0;
    case 'doubleLetter':
      return /(.)\1/.test(resolved) ? 8 : 0;
    default:
      return 0;
  }
}

function scoreWord(resolved) {
  const letters = resolved.toUpperCase().split('');
  const base = letters.reduce((sum, ch) => sum + (LETTER_POINTS[ch] || 1), 0);
  const lengthBonus = Math.max(0, letters.length - 2) * 5;
  const wakeBonus = letters[0] === wake ? WAKE_BONUS : 0;
  return base + lengthBonus + wakeBonus + currentBonus(resolved);
}

function submitWord() {
  if (!playing) return;
  if (word.length < 3) {
    setFeedback('Words need at least 3 letters.', 'bad');
    return;
  }
  const resolved = resolveWord();
  if (!resolved || !dictionary.has(resolved)) {
    setFeedback('“' + wordText() + '” is not in the word list. Try another chain.', 'bad');
    return;
  }
  const score = scoreWord(resolved);
  const usedWild = word.some((entry) => entry.wild);
  if (usedWild) wildUsed = true;
  roundScore += score;
  submissionsLeft -= 1;
  wake = resolved[resolved.length - 1].toUpperCase();
  found.push({ word: resolved, score, wake });
  if (score > best.score) best = { word: resolved.toUpperCase(), score };
  word = [];
  tiles.forEach((tile) => { tile.used = false; });
  if (roundScore >= round().target) {
    finishRound(true, resolved, score);
    return;
  }
  if (submissionsLeft <= 0) {
    finishRound(false, resolved, score);
    return;
  }
  setFeedback('“' + resolved.toUpperCase() + '” accepted for +' + score + '. New wake: ' + wake + '.', 'good');
  render();
}

function finishRound(cleared, lastWord, lastScore) {
  completedScore += roundScore;
  if (cleared) clearedCount += 1;
  const note = cleared
    ? '“' + lastWord.toUpperCase() + '” +' + lastScore + ' clears ' + round().name + '.'
    : 'Out of submissions in ' + round().name + '.';
  if (roundIndex >= rounds.length - 1) {
    endGame(note);
    return;
  }
  roundIndex += 1;
  startRound();
  setFeedback(note + ' ' + round().name + ' begins — wake ' + wake + '.', cleared ? 'good' : 'bad');
  render();
}

function startRound() {
  roundScore = 0;
  submissionsLeft = round().submissions;
  wake = round().wake;
  wildUsed = false;
  word = [];
  buildTiles();
  el.roundTitle.textContent = round().name;
  el.roundGoal.textContent = round().goal;
  el.targetScore.textContent = String(round().target);
}

function startGame() {
  roundIndex = 0;
  completedScore = 0;
  clearedCount = 0;
  found = [];
  best = { word: '—', score: 0 };
  playing = true;
  el.startScreen.hidden = true;
  el.endScreen.hidden = true;
  el.gameScreen.hidden = false;
  startRound();
  setFeedback('Round 1 is ready. Find a word that starts with the wake letter.', '');
  render();
}

function endGame(note) {
  playing = false;
  el.gameScreen.hidden = true;
  el.endScreen.hidden = false;
  el.finalTitle.textContent = clearedCount === rounds.length ? 'Perfect current' : 'Game complete';
  el.finalSummary.textContent = note + ' You cleared ' + clearedCount + ' of ' + rounds.length + ' rounds in Lettercurrent.';
  el.finalScore.textContent = String(totalScore());
  el.bestWord.textContent = best.word;
  el.roundsCleared.textContent = clearedCount + '/' + rounds.length;
  el.roundLabel.textContent = 'Finished';
  el.totalScore.textContent = String(totalScore());
  renderFound();
}

function shuffleRack() {
  if (!playing) return;
  clearWord();
  const letters = tiles.filter((tile) => !tile.wild);
  letters.push(letters.shift());
  tiles = letters.concat(tiles.filter((tile) => tile.wild));
  render();
}

function formable(wordToCheck) {
  const counts = {};
  round().rack.forEach((letter) => { counts[letter] = (counts[letter] || 0) + 1; });
  let wildLeft = wildUsed ? 0 : 1;
  for (const ch of wordToCheck.toUpperCase()) {
    if (counts[ch] > 0) counts[ch] -= 1;
    else if (wildLeft > 0 && VOWELS.includes(ch)) wildLeft -= 1;
    else return false;
  }
  return true;
}

function giveHint() {
  if (!playing) return;
  let suggestion = null;
  dictionary.forEach((candidate) => {
    if (candidate.length >= 3 && formable(candidate)) {
      const wakes = candidate[0].toUpperCase() === wake;
      const bestWakes = suggestion && suggestion[0].toUpperCase() === wake;
      if (!suggestion || (wakes && !bestWakes) || (wakes === bestWakes && candidate.length > suggestion.length)) {
        suggestion = candidate;
      }
    }
  });
  roundScore = Math.max(0, roundScore - HINT_COST);
  if (suggestion) {
    setFeedback('Hint (−' + HINT_COST + '): try a ' + suggestion.length + '-letter word starting with ' + suggestion[0].toUpperCase() + '.', '');
  } else {
    setFeedback('Hint (−' + HINT_COST + '): no word is left in this rack.', 'bad');
  }
  render();
}

el.startButton.addEventListener('click', startGame);
el.againButton.addEventListener('click', startGame);
el.submitButton.addEventListener('click', submitWord);
el.clearButton.addEventListener('click', clearWord);
el.shuffleButton.addEventListener('click', shuffleRack);
el.hintButton.addEventListener('click', giveHint);

document.addEventListener('keydown', (event) => {
  if (!playing) return;
  if (event.key === 'Enter') {
    event.preventDefault();
    submitWord();
  } else if (event.key === 'Backspace') {
    event.preventDefault();
    removeLast();
  } else if (/^[a-zA-Z]$/.test(event.key)) {
    typeLetter(event.key.toUpperCase());
  }
});

renderFound();
renderStatus();
