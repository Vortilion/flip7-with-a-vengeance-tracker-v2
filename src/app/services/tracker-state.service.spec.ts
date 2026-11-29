import { TestBed } from '@angular/core/testing';
import { TrackerStateService } from './tracker-state.service';

describe('TrackerStateService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  it('updates the deck and hand and can undo the draw', () => {
    const tracker = TestBed.inject(TrackerStateService);

    tracker.addToHand('5');
    expect(tracker.hand()).toEqual(['5']);
    expect(tracker.deck()['5']).toBe(4);

    tracker.undo();
    expect(tracker.hand()).toEqual([]);
    expect(tracker.deck()['5']).toBe(5);
  });

  it('returns hand cards to the deck and resets to a fresh game', () => {
    const tracker = TestBed.inject(TrackerStateService);
    tracker.addToHand('5');
    tracker.returnHandToDeck();
    expect(tracker.deck()['5']).toBe(5);

    tracker.playCard('8');
    tracker.resetAll();
    expect(tracker.deck()['8']).toBe(8);
    expect(tracker.hand()).toEqual([]);
  });
});
