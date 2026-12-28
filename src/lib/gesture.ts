/** What one wheel event means: nothing new, or the start of a fresh swipe forwards or backwards. */
export type Swipe = -1 | 0 | 1;

const GAP_MS = 220; // silence that ends a gesture
const START_PX = 18; // movement needed before a gesture counts

/**
 * Tells separate swipes apart, so that one swipe moves one panel.
 * A trackpad keeps sending events for a second or more after the fingers lift. Those must not count again,
 * so a new swipe needs either a pause or a clear speed-up after the old one has faded.
 * Uses the time each event was created, which stays correct when the page is busy.
 */
export function createSwipeReader(lockMs: number) {
  let last = -1e9, moved = -1e9, sum = 0, armed = true, peak = 0, slow = 0, rises = 0;
  const arm = () => { armed = true; sum = 0; };
  return {
    read(d: number, time: number): Swipe {
      const dt = time - last;
      last = time;
      if (dt > GAP_MS) arm();
      if (!armed) {
        const speed = Math.abs(d) / Math.min(100, Math.max(8, dt));
        peak = Math.max(peak, speed);
        slow = slow ? slow * 0.7 + speed * 0.3 : speed;
        const faded = slow < peak * 0.5 || rises > 0;
        rises = faded && speed > 1 && speed > slow * 1.5 ? rises + 1 : 0;
        if (rises < 2) return 0;
        arm();
      }
      sum = Math.sign(sum) === -Math.sign(d) ? d : sum + d;
      if (time - moved < lockMs || Math.abs(sum) < START_PX) return 0;
      const way = sum > 0 ? 1 : -1;
      moved = time;
      this.use();
      return way;
    },
    /** Marks the current gesture as spent. */
    use() { armed = false; sum = 0; peak = 0; slow = 0; rises = 0; },
  };
}
