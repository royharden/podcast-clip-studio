import { cutDemoEpisode } from "../src/lib/demoCut";
import { supabaseConfigured } from "../src/lib/supabase";

const clips = cutDemoEpisode(5);
const summary = clips.map((clip) => ({
  startS: clip.startS,
  endS: clip.endS,
  durationS: Number((clip.endS - clip.startS).toFixed(3)),
  clipScore: Number(clip.clipScore.toFixed(6)),
  clipType: clip.clipType,
  lowConfidence: clip.lowConfidence,
  segmentIds: clip.segmentIds,
  textStart: clip.text.slice(0, 80),
}));

console.log(JSON.stringify({
  journey: "demo-mock-clip-cut",
  segmentSource: "DEMO_SEGMENTS",
  clipCount: clips.length,
  clips: summary,
  persistence: supabaseConfigured
    ? "supabase-configured"
    : "blocked-no-vite-supabase-env",
}, null, 2));
