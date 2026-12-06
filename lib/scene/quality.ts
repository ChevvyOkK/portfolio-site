export type QualityStep = "aberration" | "bloom" | "resolution";

/**
 * Watches frame times and, while the average stays under the target, gives up the
 * effects one at a time before lowering the rendering resolution.
 * Each step gets a fresh window so the next decision measures its effect.
 */
export class QualityGovernor {
  private elapsed = 0;
  private frames = 0;
  private seen = 0;
  private crawling = 0;
  private readonly steps: QualityStep[] = ["aberration", "bloom", "resolution"];

  constructor(
    private readonly minFps = 40,
    private readonly window = 2,
    /** Ignore the first seconds: shader compilation and font loading stall them. */
    private warmup = 1.5,
  ) {}

  /** Feeds one frame; returns the effect to switch off, if any. */
  sample(dt: number): QualityStep | null {
    if (this.steps.length === 0) return null;
    // Software rendering manages a few frames per second: waiting out the warm-up and a
    // measuring window per effect would keep the page unresponsive for seconds. Skip the
    // first frames (shader compilation), and if the next ones still crawl, drop everything.
    this.seen += 1;
    if (this.seen > 2) {
      this.crawling = dt > 0.2 ? this.crawling + 1 : 0;
      if (this.crawling >= 3) {
        this.steps.length = 0;
        return "resolution";
      }
    }
    if (this.warmup > 0) {
      this.warmup -= dt;
      return null;
    }
    this.elapsed += dt;
    this.frames += 1;
    if (this.elapsed < this.window) return null;

    const fps = this.frames / this.elapsed;
    this.elapsed = 0;
    this.frames = 0;
    return fps < this.minFps ? this.steps.shift()! : null;
  }
}
