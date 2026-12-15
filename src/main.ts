import '@fontsource-variable/red-rose';
import '@fontsource-variable/figtree';
import '@fontsource-variable/orbitron';
import '@fontsource/almarai/latin-400.css';
import '@fontsource/almarai/latin-700.css';
import '@fontsource/klee-one/latin-600.css';
import '@fontsource/delius-unicase/latin-700.css';

import { deal } from './deck';
import './style/style.scss';

type Player = 'Blue' | 'Orange';

const SETTINGS: HTMLFormElement = document.querySelector('#settings form')!;
const START: HTMLButtonElement = document.querySelector('#start')!;
const FIELD: HTMLElement = document.querySelector('#field')!;
const DIALOG: HTMLDialogElement = document.querySelector('dialog')!;
const SCORES: HTMLElement = document.querySelector('.scores')!;
const POINTS: Record<Player, number> = { Blue: 0, Orange: 0 };
const TURN: HTMLSpanElement = document.querySelector('#turn')!;
const OPEN: HTMLButtonElement[] = [];
const FLIP_MS: number = 300;
const MISMATCH_MS: number = 800;
const SCORE_MS: number = 1200;

let player: Player = 'Blue';
let timer: number;
let deadline: number;
let remaining: number;
let pending: (() => void) | undefined;

Object.assign(window, { init });

/** Connect each screen to its actions once. */
function init(): void {
  document.querySelector('#play')!.addEventListener('click', openSettings);
  SETTINGS.addEventListener('change', updateSettings);
  SETTINGS.addEventListener('submit', startGame);
  FIELD.addEventListener('click', reveal);
  document.querySelector('#exit')!.addEventListener('click', pauseGame);
  DIALOG.addEventListener('close', resumeGame);
  document.querySelector('#quit')!.addEventListener('click', goHome);
  document.querySelector('#restart')!.addEventListener('click', goHome);
}

/**
 * Show only the active step of the game.
 * @param id - ID of the screen to display.
 */
function show(id: string): void {
  for (const SCREEN of Array.from(document.querySelectorAll<HTMLElement>('main > section'))) {
    SCREEN.hidden = SCREEN.id !== id;
  }
}

/** Reset the three choices while keeping the first theme as a preview. */
function openSettings(): void {
  SETTINGS.reset();
  for (const LABEL of Array.from(SETTINGS.querySelectorAll('.chosen'))) {
    LABEL.classList.remove('chosen');
  }
  START.disabled = true;
  setPreview('code-vibes', 'Code vibes');
  document.querySelector('#theme')!.textContent = 'Theme';
  document.querySelector('#player')!.textContent = 'Player';
  document.querySelector('#size')!.textContent = 'Board size';
  show('settings');
}

/**
 * Match the selected theme to its panel in the shared preview graphic.
 * @param theme - Theme key used to select the preview panel.
 * @param name - Display name used to label the preview.
 */
function setPreview(theme: string, name: string): void {
  document.body.dataset.theme = theme;
  document.querySelector('.preview')!.ariaLabel = name + ' theme preview';
}

/**
 * Update only the changed value and enable Start after all choices.
 * @param event - Change event from the selected settings radio button.
 */
function updateSettings(event: Event): void {
  const INPUT: HTMLInputElement = event.target as HTMLInputElement;
  const LABEL: HTMLElement = document.getElementById(INPUT.name)!;
  const NAME: string = INPUT.labels![0].textContent.trim().replace(' theme', '');
  if (INPUT.name === 'theme') {
    setPreview(INPUT.value, NAME);
  }
  LABEL.textContent = INPUT.name === 'player' ? NAME + ' Player' : NAME;
  LABEL.classList.add('chosen');
  LABEL.animate([{ transform: 'translateY(-8px)', opacity: 0 }, { transform: 'none', opacity: 1 }], FLIP_MS);
  START.disabled = !SETTINGS.checkValidity();
}

/**
 * Start the selected player with an untouched deck and empty scores.
 * @param event - Settings form submission that starts the round.
 */
function startGame(event: SubmitEvent): void {
  event.preventDefault();
  const OPTIONS: FormData = new FormData(SETTINGS);
  const THEME: string = String(OPTIONS.get('theme'));
  player = OPTIONS.get('player') as Player;
  POINTS.Blue = POINTS.Orange = 0;
  document.querySelector('header')!.prepend(SCORES);
  updateStatus();
  setButtons(THEME);
  deal(FIELD, THEME, Number(OPTIONS.get('size')));
  show('game');
}

/**
 * Apply the theme's dialog and result wording.
 * @param theme - Key of the theme whose wording to use.
 */
function setButtons(theme: string): void {
  const GAMING: boolean = theme === 'gaming';
  const LONG_LABEL: boolean = GAMING || theme === 'food';
  DIALOG.querySelector('#resume')!.textContent = LONG_LABEL ? 'No, back to game' : 'Back to game';
  DIALOG.querySelector('#quit')!.textContent = GAMING ? 'Yes, quit game' : 'Exit game';
  document.querySelector('#restart')!.textContent = theme === 'code-vibes' ? 'Back to start' : 'Home';
}

/** Reflect the current turn and both totals in the header. */
function updateStatus(): void {
  TURN.ariaLabel = player;
  SCORES.querySelector('.blue strong')!.textContent = String(POINTS.Blue);
  SCORES.querySelector('.orange strong')!.textContent = String(POINTS.Orange);
}

/**
 * Accept only distinct, face-down cards outside a pending evaluation.
 * @param event - Click event used to locate the card on the board.
 */
function reveal(event: MouseEvent): void {
  const CARD: HTMLButtonElement | null = (event.target as Element).closest('.card');
  if (!CARD || CARD.disabled || pending) {
    return;
  }
  CARD.disabled = true;
  CARD.classList.add('is-flipped');
  CARD.ariaLabel = CARD.dataset.motif!;
  OPEN.push(CARD);
  if (OPEN.length === 2) {
    const MATCH: boolean = OPEN[0].dataset.motif === OPEN[1].dataset.motif;
    schedule(MATCH ? scorePair : conceal, MATCH ? FLIP_MS : FLIP_MS + MISMATCH_MS);
  }
}

/**
 * Keep the scheduled step available for pausing during a flip.
 * @param step - Action to run when the timer expires.
 * @param delay - Time to wait in milliseconds.
 */
function schedule(step: () => void, delay: number): void {
  pending = step;
  deadline = performance.now() + delay;
  timer = window.setTimeout(advance, delay);
}

/** Release the input lock unless the step schedules another animation. */
function advance(): void {
  const STEP: () => void = pending!;
  pending = undefined;
  STEP();
}

/** Keep matched cards visible and disabled for the rest of the round. */
function scorePair(): void {
  for (const CARD of OPEN) {
    CARD.classList.add('matched');
  }
  OPEN.length = 0;
  POINTS[player]++;
  updateStatus();
  if (POINTS.Blue + POINTS.Orange === FIELD.childElementCount / 2) {
    showScore();
  }
}

/** Turn both cards back before unlocking the next turn. */
function conceal(): void {
  for (const CARD of OPEN) {
    CARD.classList.remove('is-flipped');
    CARD.ariaLabel = CARD.value;
  }
  schedule(switchPlayer, FLIP_MS);
}

/** Return the missed pair to play and pass the turn. */
function switchPlayer(): void {
  for (const CARD of OPEN) {
    CARD.disabled = false;
  }
  OPEN.length = 0;
  player = player === 'Blue' ? 'Orange' : 'Blue';
  updateStatus();
}

/** Preserve any remaining evaluation time while the modal is open. */
function pauseGame(): void {
  if (pending) {
    window.clearTimeout(timer);
    remaining = Math.max(0, deadline - performance.now());
  }
  DIALOG.showModal();
}

/** Continue the interrupted turn on Back or Escape. */
function resumeGame(): void {
  if (pending) {
    schedule(pending, remaining);
  }
}

/** Discard the deck and any suspended evaluation. */
function goHome(): void {
  window.clearTimeout(timer);
  pending = undefined;
  OPEN.length = 0;
  FIELD.replaceChildren();
  show('home');
}

/** Reuse the live scores for the final tally. */
function showScore(): void {
  document.querySelector('#standings')!.append(SCORES);
  show('score');
  window.setTimeout(showResult, SCORE_MS);
}

/** Slide the winner or draw over the final score. */
function showResult(): void {
  const RESULT: HTMLElement = document.querySelector('#result')!;
  const DRAW: boolean = POINTS.Blue === POINTS.Orange;
  const WINNER: Player = POINTS.Blue > POINTS.Orange ? 'Blue' : 'Orange';
  RESULT.dataset.outcome = DRAW ? 'Draw' : WINNER;
  RESULT.querySelector('p')!.textContent = DRAW ? 'It’s a' : 'The winner is';
  RESULT.querySelector('h2')!.textContent = DRAW ? 'DRAW' : WINNER + ' Player';
  RESULT.addEventListener('animationend', hideScore, { once: true });
  RESULT.hidden = false;
}

/** Remove the previous screen once the result covers it. */
function hideScore(): void {
  document.querySelector<HTMLElement>('#score')!.hidden = true;
}
