import { Injectable } from '@angular/core';

export const NUMBER_CARDS = [
  '0',
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  '12',
  '13',
] as const;

export const SPECIAL_CARDS = [
  '-2',
  '-4',
  '-6',
  '-8',
  '-10',
  '%2',
  'Just One More',
  'Flip Four',
  'Swap',
  'Steal',
  'Discard',
  'Lucky 13',
  'Unlucky 7',
] as const;

export const ALL_CARDS = [...NUMBER_CARDS, ...SPECIAL_CARDS] as const;

export type Card = (typeof ALL_CARDS)[number];
export type NumberCard = (typeof NUMBER_CARDS)[number];
export type SpecialCard = (typeof SPECIAL_CARDS)[number];
export type Deck = Record<Card, number>;

const REPLACEMENT_CARDS = ['-2', '-4', '-6', '-8', '-10', '%2'] as const;
const NEW_CARDS = ['Lucky 13', 'Unlucky 7'] as const;

@Injectable({ providedIn: 'root' })
export class CardCatalogService {
  readonly allCards = ALL_CARDS;
  readonly numberCards = NUMBER_CARDS;

  isCard(value: unknown): value is Card {
    return typeof value === 'string' && (ALL_CARDS as readonly string[]).includes(value);
  }

  isNumberCard(card: Card): card is NumberCard {
    return (NUMBER_CARDS as readonly string[]).includes(card);
  }

  isSpecialCard(card: Card): card is SpecialCard {
    return !this.isNumberCard(card);
  }

  makeInitialDeck(): Deck {
    const numberCounts = Object.fromEntries(
      NUMBER_CARDS.map((card) => [
        card,
        card === '0' ? 1 : card === '7' ? 6 : card === '13' ? 12 : Number(card),
      ]),
    ) as Pick<Deck, NumberCard>;

    const specialCounts: Pick<Deck, SpecialCard> = {
      '-2': 1,
      '-4': 1,
      '-6': 1,
      '-8': 1,
      '-10': 1,
      '%2': 1,
      'Just One More': 2,
      'Flip Four': 2,
      Swap: 2,
      Steal: 2,
      Discard: 2,
      'Lucky 13': 1,
      'Unlucky 7': 1,
    };

    return { ...numberCounts, ...specialCounts };
  }

  restoreDeck(savedDeck: unknown): Deck {
    const defaultDeck = this.makeInitialDeck();
    if (!this.isRecord(savedDeck)) return defaultDeck;

    const currentCards: Partial<Deck> = {};
    for (const card of ALL_CARDS) {
      const count = savedDeck[card];
      if (typeof count === 'number' && Number.isFinite(count) && count >= 0) {
        currentCards[card] = count;
      }
    }

    const matchesDeck = (expected: Deck): boolean =>
      ALL_CARDS.every((card) => currentCards[card] === expected[card]);

    if (matchesDeck({ ...defaultDeck, '7': 7 })) return defaultDeck;
    if (matchesDeck({ ...defaultDeck, '13': 13 })) return defaultDeck;

    const previousDefaultDeck: Record<string, number> = {
      ...defaultDeck,
      '+2': 1,
      '+4': 1,
      '+6': 1,
      '+8': 1,
      '+10': 1,
      x2: 1,
      'Just One More': 3,
      'Flip Four': 3,
      Swap: 3,
      Steal: 3,
      Discard: 3,
    };
    for (const card of [...REPLACEMENT_CARDS, ...NEW_CARDS]) {
      delete previousDefaultDeck[card];
    }

    const isPreviousDefaultDeck =
      REPLACEMENT_CARDS.every((card) => !(card in savedDeck)) &&
      NEW_CARDS.every((card) => !(card in savedDeck) || savedDeck[card] === defaultDeck[card]) &&
      ALL_CARDS.filter(
        (card) =>
          !(REPLACEMENT_CARDS as readonly string[]).includes(card) &&
          !(NEW_CARDS as readonly string[]).includes(card),
      ).every((card) => currentCards[card] === previousDefaultDeck[card]);

    if (isPreviousDefaultDeck) return defaultDeck;

    return { ...defaultDeck, ...currentCards };
  }

  sortedHandAfterAdd(hand: readonly Card[], card: Card): Card[] {
    const newHand = [...hand, card];
    const numeric = newHand
      .filter((item) => this.isNumberCard(item))
      .sort((a, b) => Number(a) - Number(b));
    const others = newHand.filter((item) => !this.isNumberCard(item));
    return [...others, ...numeric];
  }

  removeOneCardFromHand(hand: readonly Card[], card: Card): Card[] {
    const index = hand.indexOf(card);
    if (index === -1) return [...hand];
    return [...hand.slice(0, index), ...hand.slice(index + 1)];
  }

  sum(deck: Deck): number {
    return Object.values(deck).reduce((total, count) => total + count, 0);
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
  }
}
