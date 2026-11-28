export interface FlatJev {
  hook?: { score?: unknown; confidence?: unknown };
  standalone?: { noul?: unknown };
  risky?: { noul?: unknown };
  clip_type?: { choice?: unknown };
}

export interface JevAnswerLike {
  response?: Record<string, unknown>;
}

export function flattenJevAnswers(answers: JevAnswerLike[]): Record<string, FlatJev> {
  const flat: Record<string, FlatJev> = {};
  for (const ans of answers) {
    if (!ans.response) continue;
    for (const [questionKey, value] of Object.entries(ans.response)) {
      const match = questionKey.match(/^(s\d+)__(\w+)$/);
      if (!match) continue;
      const segmentKey = match[1];
      const field = match[2];
      flat[segmentKey] = flat[segmentKey] ?? {};
      (flat[segmentKey] as Record<string, unknown>)[field] = value;
    }
  }
  return flat;
}

export function fieldsFromFlatJev(record: FlatJev) {
  const hook = typeof record.hook?.score === "number" ? record.hook.score : 0;
  const hookConf = typeof record.hook?.confidence === "number" ? record.hook.confidence : 0;
  const standaloneP = typeof record.standalone?.noul === "number" ? record.standalone.noul : 0;
  const riskyP = typeof record.risky?.noul === "number" ? record.risky.noul : 0;
  const clipType = typeof record.clip_type?.choice === "string" ? record.clip_type.choice : "uncertain";
  return {
    hook,
    hook_conf: hookConf,
    standalone: Math.abs(2 * standaloneP - 1),
    risky: riskyP,
    clip_type: clipType,
  };
}
