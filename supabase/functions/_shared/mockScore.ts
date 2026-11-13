// Deterministic stand-in used when TYPESAFE_API_KEY is absent.
// The browser pipeline still applies fieldsFromFlatJev to these answers.

export interface MockJudgement {
  clip_type: string;
  hook: number;
  standaloneNoul: number;
  riskyNoul: number;
  hookConfidence: number;
}

export function judgeMockSegment(text: string): MockJudgement {
  const lower = text.toLowerCase();
  const filler = /welcome|sponsor|rate us|thanks for listening|find me at|subscribe/.test(lower);
  const story = /mistake|burned|almost died|fired|walk me through|turned it around/.test(lower);
  const stat = /\d+%|\d+ (hours|months|customers|percent)/.test(lower);
  const tip = /advice|my rule|concretely|first|build the/.test(lower);
  const hot = /hot take|overrated|underrated|nobody|never/.test(lower);
  const clip_type = filler ? "filler" : story ? "story" : stat ? "stat" : tip ? "tip" : hot ? "hot_take" : "uncertain";
  const hook = filler ? 1 : story ? 3.8 : stat ? 3.2 : hot ? 3.4 : tip ? 2.8 : 1.8;
  return {
    clip_type,
    hook,
    standaloneNoul: filler ? 0.9 : 0.7,
    riskyNoul: 0.05,
    hookConfidence: 0.6,
  };
}

export function mockJevAnswer(key: string, text: string) {
  const judged = judgeMockSegment(text);
  return {
    key,
    response: {
      model: "mock",
      [`${key}__hook`]: { type: "score", score: judged.hook, confidence: judged.hookConfidence },
      [`${key}__standalone`]: { type: "noul", noul: judged.standaloneNoul },
      [`${key}__clip_type`]: { type: "choice", choice: judged.clip_type, confidence: 0.7 },
      [`${key}__risky`]: { type: "noul", noul: judged.riskyNoul },
    },
  };
}
