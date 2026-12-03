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
    expect(tracker.drawnCards().has('5')).toBe(true);

    tracker.undo();
    expect(tracker.hand()).toEqual([]);
    expect(tracker.deck()['5']).toBe(5);
    expect(tracker.drawnCards().has('5')).toBe(false);
  });

  it('only considers cards drawn from the deck eligible for stealing', () => {
    const tracker = TestBed.inject(TrackerStateService);

    expect(tracker.drawnCards().has('5')).toBe(false);
    tracker.stealToHand('5');
    expect(tracker.drawnCards().has('5')).toBe(false);
    expect(tracker.hand()).toEqual([]);

    tracker.playCard('5');
    expect(tracker.drawnCards().has('5')).toBe(true);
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
