import { describe, expect, it } from "vitest";
import { computeClipScore, type ScoredSegment } from "@/lib/clips";
import { cutDemoEpisode } from "@/lib/demoCut";
import { DEMO_SEGMENTS } from "@/lib/demoEpisode";

describe("demo clip cut", () => {
  it("cuts the bundled transcript with the shipped ranker", () => {
    const clips = cutDemoEpisode(5);
    expect(clips.length).toBeGreaterThan(0);
    expect(clips.length).toBeLessThanOrEqual(5);
    expect(DEMO_SEGMENTS.length).toBeGreaterThan(clips.length);

    for (const clip of clips) {
      expect(clip.endS - clip.startS).toBeGreaterThanOrEqual(15);
      expect(clip.endS - clip.startS).toBeLessThanOrEqual(75);
      expect(clip.clipScore).toBeGreaterThan(0);
      expect(clip.text.length).toBeGreaterThan(0);
      expect(clip.segmentIds.length).toBeGreaterThan(0);
    }

    const starts = clips.map((clip) => clip.startS);
    expect([...starts].sort((a, b) => a - b)).toEqual(starts);
    for (let i = 1; i < clips.length; i += 1) {
      expect(clips[i].startS).toBeGreaterThanOrEqual(clips[i - 1].endS + 60);
    }

    const joined = clips.map((clip) => clip.text).join("\n");
    expect(joined).toContain("biggest mistake");
    expect(clips.some((clip) => clip.startS === 0)).toBe(false);
    expect(clips.every((clip) => clip.clipType !== "filler")).toBe(true);
  });

  it("gates a risky segment to score zero", () => {
    const risky: ScoredSegment = {
      idx: 0,
      start_s: 0,
      end_s: 30,
      text: "a strong hook that is unsafe out of context",
      hook: 4,
      hook_conf: 0.9,
      standalone: 1,
      risky: 0.5,
      clip_type: "hot_take",
    };
    expect(computeClipScore(risky)).toBe(0);
  });
});
