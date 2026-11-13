import { pickClips, type ScoredSegment } from "@/lib/clips";
import { DEMO_SEGMENTS } from "@/lib/demoEpisode";
import { fieldsFromFlatJev, flattenJevAnswers } from "@/lib/jevFields";
import { mockJevAnswer } from "@/lib/mockScore";
import type { ClipType } from "@/types";

const BATCH = 10;

export interface DemoCutClip {
  segmentIds: number[];
  startS: number;
  endS: number;
  clipScore: number;
  clipType: ClipType;
  text: string;
  lowConfidence: boolean;
}

/** Same mock answers and field mapping the demo pipeline uses, then the shipped cut. */
export function cutDemoEpisode(topN = 5): DemoCutClip[] {
  const scored: ScoredSegment[] = [];
  for (let offset = 0; offset < DEMO_SEGMENTS.length; offset += BATCH) {
    const batch = DEMO_SEGMENTS.slice(offset, offset + BATCH);
    const answers = batch.map((segment, index) => mockJevAnswer(`s${index}`, segment.text));
    const flat = flattenJevAnswers(answers);
    batch.forEach((segment, index) => {
      const fields = fieldsFromFlatJev(flat[`s${index}`] ?? {});
      scored.push({
        idx: segment.idx,
        start_s: segment.start_s,
        end_s: segment.end_s,
        text: segment.text,
        hook: fields.hook,
        hook_conf: fields.hook_conf,
        standalone: fields.standalone,
        risky: fields.risky,
        clip_type: fields.clip_type as ClipType,
      });
    });
  }
  return pickClips(scored, topN).map((clip) => ({
    segmentIds: clip.segmentIds,
    startS: clip.startS,
    endS: clip.endS,
    clipScore: clip.clipScore,
    clipType: clip.clipType,
    text: clip.text,
    lowConfidence: clip.lowConfidence,
  }));
}
