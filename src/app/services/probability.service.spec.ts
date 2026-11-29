import { CardCatalogService } from './card-catalog.service';
import { CardStat, ProbabilityService } from './probability.service';

describe('ProbabilityService', () => {
  const catalog = new CardCatalogService();
  const service = new ProbabilityService(catalog);
  const stats: CardStat[] = [
    { card: '7', left: 6, prob: 6 },
    { card: 'Unlucky 7', left: 1, prob: 1 },
    { card: '8', left: 8, prob: 8 },
    { card: '13', left: 12, prob: 12 },
    { card: 'Lucky 13', left: 1, prob: 100 },
  ];

  it('groups Unlucky 7 with the normal 7 for duplicate probability', () => {
    expect(service.calculateDuplicateProbability(['Unlucky 7'], stats)).toBe(7);
  });

  it('allows a second 13 and counts the third as bust risk', () => {
    expect(service.calculateDuplicateProbability(['13'], stats)).toBe(0);
    expect(service.calculateDuplicateProbability(['13', '13'], stats)).toBe(12);
  });

  it('does not include action cards in duplicate-number probability', () => {
    expect(service.calculateDuplicateProbability(['Lucky 13'], stats)).toBe(0);
  });
});
