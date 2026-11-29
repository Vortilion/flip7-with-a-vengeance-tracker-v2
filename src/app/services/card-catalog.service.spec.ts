import { CardCatalogService } from './card-catalog.service';

describe('CardCatalogService', () => {
  const service = new CardCatalogService();

  it('creates the expected 108-card standard deck', () => {
    const deck = service.makeInitialDeck();

    expect(service.sum(deck)).toBe(108);
    expect(deck['7']).toBe(6);
    expect(deck['13']).toBe(12);
    expect(deck['Unlucky 7']).toBe(1);
  });

  it('sorts number cards and keeps special cards before them', () => {
    expect(service.sortedHandAfterAdd(['5', 'Just One More', '2'], '4')).toEqual([
      'Just One More',
      '2',
      '4',
      '5',
    ]);
  });

  it('restores partial decks and migrates an older default deck', () => {
    expect(service.restoreDeck({ '5': 2 })['5']).toBe(2);
    expect(service.restoreDeck({ ...service.makeInitialDeck(), '7': 7 })['7']).toBe(6);
  });
});
