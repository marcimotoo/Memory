const MOTIFS: Record<string, string[]> = {
  'code-vibes': [
    'Git', 'TypeScript', 'JavaScript', 'HTML', 'VS Code', 'Django', 'CSS', 'Angular', 'Terminal',
    'Python', 'GitHub', 'Node.js', 'Bootstrap', 'Vue', 'React', 'Sass', 'Database', 'Firebase',
  ],
  gaming: [
    'Circle', 'Square', 'Triangle', 'Maze', 'Pixel face', 'Mushroom', 'Dice', 'Banana', 'Controller',
    'Ghost chase', 'Star coin', 'Snake', 'Level up', 'Yellow chomper', 'Handheld', 'Puzzle', 'Ace', 'Play',
  ],
  'developer-academy-projects': [
    'Noodles', 'Soup', 'Eggs', 'Blossom', 'Join', 'Chef hat', 'Green square', 'Basket', 'Red and white ball',
    'Tic-tac-toe', 'Smiley', 'Purple arrow', 'Chat', 'Sombrero', 'Trees', 'Contacts', 'Shark', 'Currency',
  ],
  food: [
    'Fries', 'Pizza', 'Sandwich', 'Donut', 'Sushi', 'Corn dog', 'Burger', 'Pretzel', 'Cupcake',
    'Chocolate pudding', 'Flan', 'Chocolate bar', 'Chicken', 'Wrap', 'Taco', 'Ice cream', 'Salad', 'Macarons',
  ],
};

const IMAGES: Record<string, string> = import.meta.glob('./img/*/card-*.png', {
  eager: true,
  import: 'default',
});
const TEMPLATE: HTMLTemplateElement = document.querySelector('#card')!;

/**
 * Shuffle in place, choosing each remaining position with equal probability.
 * @param cards - Motif indices to reorder.
 */
function shuffle(cards: number[]): void {
  for (let index: number = cards.length - 1; index > 0; index--) {
    const OTHER: number = Math.floor(Math.random() * (index + 1));
    [cards[index], cards[OTHER]] = [cards[OTHER], cards[index]];
  }
}

/**
 * Draw distinct motifs before shuffling their pairs.
 * @param field - Board element that receives the cards.
 * @param theme - Key of the theme to use for card images.
 * @param count - Total number of cards, including both cards in each pair.
 */
export function deal(field: HTMLElement, theme: string, count: number): void {
  const POOL: number[] = [...MOTIFS[theme].keys()];
  shuffle(POOL);
  const SELECTED: number[] = POOL.slice(0, count / 2);
  const DECK: number[] = [...SELECTED, ...SELECTED];
  shuffle(DECK);
  field.replaceChildren();
  field.dataset.size = String(count);
  for (const [POSITION, MOTIF] of DECK.entries()) {
    field.append(createCard(theme, MOTIF, POSITION));
  }
}

/**
 * Clone the card without exposing its motif to screen readers while face down.
 * @param theme - Key of the theme to use for the card images.
 * @param motif - Zero-based index of the card motif within the theme.
 * @param position - Zero-based position used to label the face-down card.
 */
function createCard(theme: string, motif: number, position: number): HTMLButtonElement {
  const CARD: HTMLButtonElement = TEMPLATE.content.firstElementChild!.cloneNode(true) as HTMLButtonElement;
  const BACK: HTMLImageElement = CARD.querySelector('img')!;
  const FRONT: HTMLImageElement = CARD.querySelector('.card__face--front')!;
  const NUMBER: string = String(motif + 1).padStart(2, '0');
  BACK.src = IMAGES[`./img/${theme}/card-back.png`];
  FRONT.src = IMAGES[`./img/${theme}/card-${NUMBER}-front.png`];
  FRONT.alt = MOTIFS[theme][motif];
  CARD.dataset.motif = FRONT.alt;
  CARD.value = `Card ${position + 1}`;
  CARD.ariaLabel = CARD.value;
  return CARD;
}
