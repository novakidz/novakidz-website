export type AgeBand = "2-3" | "3-4" | "4-5";
export type LearningLocale = "en" | "ar" | "id";
export type LearningPillarId =
  | "language-literacy"
  | "mathematics-logic"
  | "creativity-expression"
  | "science-discovery"
  | "social-emotional";

export type LearningPillar = {
  id: LearningPillarId;
  title: string;
  description: string;
};

export type LearningObjective = {
  id: string;
  pillarId: LearningPillarId;
  title: string;
  statement: string;
  ageBands: AgeBand[];
  observableEvidence: string[];
  status: "draft";
  translationStatus: Record<LearningLocale, "draft" | "not-started">;
};

export type ActivityTemplateType =
  | "interactive-game"
  | "story-read-along"
  | "purposeful-video"
  | "listening-speaking"
  | "letter-reading"
  | "creative-open-ended"
  | "parent-child-offline";

export type ActivityTemplate = {
  type: ActivityTemplateType;
  purpose: string;
  requiredFields: readonly string[];
};

export const AGE_BANDS: Record<AgeBand, { label: string; designGuidance: string[] }> = {
  "2-3": {
    label: "Ages 2–3",
    designGuidance: [
      "Very short, simple interactions with large touch targets",
      "Recognition, naming, matching and exploration",
      "Audio and visual cues; no independent reading requirement",
      "Encourage adult co-play",
    ],
  },
  "3-4": {
    label: "Ages 3–4",
    designGuidance: [
      "Simple multi-step interactions",
      "Vocabulary, sound awareness, counting and sorting",
      "Choice, explanation and gentle repetition",
    ],
  },
  "4-5": {
    label: "Ages 4–5",
    designGuidance: [
      "Early phonological awareness and number concepts",
      "Patterns, classification and simple reasoning",
      "Open-ended creative tasks and early multi-step problem solving",
    ],
  },
};

export const LEARNING_PILLARS: readonly LearningPillar[] = [
  {
    id: "language-literacy",
    title: "Language and literacy",
    description: "Listening, sounds, vocabulary, oral language, letters, stories and emergent reading.",
  },
  {
    id: "mathematics-logic",
    title: "Mathematics and logic",
    description: "Quantity, counting, comparison, patterns, shape, spatial reasoning and early problem-solving.",
  },
  {
    id: "creativity-expression",
    title: "Creativity and expression",
    description: "Drawing, music, imaginative play, storytelling, making and open-ended expression.",
  },
  {
    id: "science-discovery",
    title: "Science and discovery",
    description: "Observation, nature, animals, materials, cause and effect, curiosity and simple investigations.",
  },
  {
    id: "social-emotional",
    title: "Social and emotional development",
    description: "Emotion recognition, empathy, cooperation, communication, self-regulation and confidence.",
  },
];

export const ACTIVITY_TEMPLATES: readonly ActivityTemplate[] = [
  { type: "interactive-game", purpose: "Practise a focused skill through a simple interaction.", requiredFields: ["instructions", "successCriteria", "feedback", "retryPolicy"] },
  { type: "story-read-along", purpose: "Build language and comprehension through shared stories.", requiredFields: ["storyText", "audioGuidance", "conversationPrompts"] },
  { type: "purposeful-video", purpose: "Introduce an idea and connect it to an active follow-up.", requiredFields: ["videoAsset", "learningPrompt", "followUpActivity"] },
  { type: "listening-speaking", purpose: "Practise listening, naming, describing and conversation.", requiredFields: ["audioPrompt", "responseMode", "caregiverGuidance"] },
  { type: "letter-reading", purpose: "Explore sounds, letters, print and emergent reading.", requiredFields: ["targetContent", "model", "practiceItems", "audioGuidance"] },
  { type: "creative-open-ended", purpose: "Support imagination and expression without one fixed correct answer.", requiredFields: ["creativePrompt", "materials", "sharingPrompt"] },
  { type: "parent-child-offline", purpose: "Extend learning into a real-world family activity.", requiredFields: ["caregiverInstructions", "materials", "safetyNotes"] },
];

export const LEARNING_OBJECTIVES: readonly LearningObjective[] = [
  { id: "lang-listen-01", pillarId: "language-literacy", title: "Attend to familiar sounds", statement: "Notice and respond to familiar environmental, musical or speech sounds.", ageBands: ["2-3", "3-4"], observableEvidence: ["Turns attention toward a familiar sound", "Matches a familiar sound to its source"], status: "draft", translationStatus: { en: "draft", ar: "not-started", id: "not-started" } },
  { id: "lang-vocab-01", pillarId: "language-literacy", title: "Build everyday vocabulary", statement: "Recognise, name or describe familiar people, objects and actions.", ageBands: ["2-3", "3-4", "4-5"], observableEvidence: ["Selects a named familiar object", "Uses or attempts a word to name an object or action"], status: "draft", translationStatus: { en: "draft", ar: "not-started", id: "not-started" } },
  { id: "lang-story-01", pillarId: "language-literacy", title: "Engage with simple stories", statement: "Attend to a short story and respond to a familiar event, character or picture.", ageBands: ["3-4", "4-5"], observableEvidence: ["Identifies a character or event", "Responds to a simple story prompt"], status: "draft", translationStatus: { en: "draft", ar: "not-started", id: "not-started" } },
  { id: "math-quantity-01", pillarId: "mathematics-logic", title: "Notice small quantities", statement: "Recognise and compare small groups of objects in familiar play situations.", ageBands: ["2-3", "3-4"], observableEvidence: ["Selects a requested small group", "Indicates which of two groups has more or fewer"], status: "draft", translationStatus: { en: "draft", ar: "not-started", id: "not-started" } },
  { id: "math-count-01", pillarId: "mathematics-logic", title: "Count objects with support", statement: "Use number words while touching or moving objects in a small set.", ageBands: ["3-4", "4-5"], observableEvidence: ["Uses number words in sequence", "Counts objects with one-to-one pointing or moving"], status: "draft", translationStatus: { en: "draft", ar: "not-started", id: "not-started" } },
  { id: "math-pattern-01", pillarId: "mathematics-logic", title: "Explore simple patterns", statement: "Notice, continue or create a simple repeating pattern using familiar objects or sounds.", ageBands: ["3-4", "4-5"], observableEvidence: ["Chooses the next item in a simple pattern", "Creates a short repeating sequence"], status: "draft", translationStatus: { en: "draft", ar: "not-started", id: "not-started" } },
  { id: "creative-mark-01", pillarId: "creativity-expression", title: "Experiment with marks and materials", statement: "Explore making marks, shapes or forms using safe, age-appropriate materials.", ageBands: ["2-3", "3-4", "4-5"], observableEvidence: ["Tries different marks or material actions", "Makes a choice about colour, shape or material"], status: "draft", translationStatus: { en: "draft", ar: "not-started", id: "not-started" } },
  { id: "creative-imagine-01", pillarId: "creativity-expression", title: "Use imagination in play", statement: "Use objects, movement, sound or stories in an imaginative way.", ageBands: ["2-3", "3-4", "4-5"], observableEvidence: ["Uses an object symbolically", "Adds an idea or action to pretend play"], status: "draft", translationStatus: { en: "draft", ar: "not-started", id: "not-started" } },
  { id: "creative-express-01", pillarId: "creativity-expression", title: "Express an idea in different ways", statement: "Communicate an idea or feeling through drawing, movement, music or storytelling.", ageBands: ["3-4", "4-5"], observableEvidence: ["Chooses a mode of expression", "Shares or demonstrates an idea through that mode"], status: "draft", translationStatus: { en: "draft", ar: "not-started", id: "not-started" } },
  { id: "science-observe-01", pillarId: "science-discovery", title: "Observe living things", statement: "Notice and describe visible features or behaviours of familiar plants and animals.", ageBands: ["2-3", "3-4", "4-5"], observableEvidence: ["Points to a visible feature", "Describes or compares a familiar feature or behaviour"], status: "draft", translationStatus: { en: "draft", ar: "not-started", id: "not-started" } },
  { id: "science-material-01", pillarId: "science-discovery", title: "Explore materials and their properties", statement: "Explore how familiar safe materials feel, move or behave.", ageBands: ["3-4", "4-5"], observableEvidence: ["Groups materials by a noticeable property", "Describes a simple observation such as hard, soft, wet or dry"], status: "draft", translationStatus: { en: "draft", ar: "not-started", id: "not-started" } },
  { id: "science-cause-01", pillarId: "science-discovery", title: "Notice simple cause and effect", statement: "Explore how an action can lead to an observable change in a safe, supported activity.", ageBands: ["3-4", "4-5"], observableEvidence: ["Repeats an action to observe its effect", "Anticipates or describes a simple result"], status: "draft", translationStatus: { en: "draft", ar: "not-started", id: "not-started" } },
  { id: "social-emotion-01", pillarId: "social-emotional", title: "Recognise everyday feelings", statement: "Begin to notice and name familiar feelings in self or story characters.", ageBands: ["2-3", "3-4", "4-5"], observableEvidence: ["Matches a simple feeling word to an illustration or situation", "Uses a word, gesture or choice to communicate a feeling"], status: "draft", translationStatus: { en: "draft", ar: "not-started", id: "not-started" } },
  { id: "social-cooperate-01", pillarId: "social-emotional", title: "Practise turn-taking", statement: "Take part in a short shared activity with supported opportunities to wait and take a turn.", ageBands: ["2-3", "3-4", "4-5"], observableEvidence: ["Waits briefly with support", "Takes a turn in a shared activity"], status: "draft", translationStatus: { en: "draft", ar: "not-started", id: "not-started" } },
  { id: "social-empathy-01", pillarId: "social-emotional", title: "Notice others' feelings and needs", statement: "Begin to recognise how another person or character may feel and consider a caring response.", ageBands: ["3-4", "4-5"], observableEvidence: ["Identifies a possible feeling in a simple scenario", "Selects or suggests a kind response"], status: "draft", translationStatus: { en: "draft", ar: "not-started", id: "not-started" } },
];

export function getObjectivesForPillar(pillarId: LearningPillarId) {
  return LEARNING_OBJECTIVES.filter((objective) => objective.pillarId === pillarId);
}

export function validateLearningCatalogue() {
  const pillarIds = new Set(LEARNING_PILLARS.map((pillar) => pillar.id));
  const objectiveIds = new Set<string>();
  const errors: string[] = [];

  for (const objective of LEARNING_OBJECTIVES) {
    if (!pillarIds.has(objective.pillarId)) errors.push(`Unknown pillar for objective: ${objective.id}`);
    if (objectiveIds.has(objective.id)) errors.push(`Duplicate objective ID: ${objective.id}`);
    objectiveIds.add(objective.id);
    if (objective.ageBands.length === 0) errors.push(`Objective has no age band: ${objective.id}`);
    if (objective.observableEvidence.length === 0) errors.push(`Objective has no observable evidence: ${objective.id}`);
    if (objective.status !== "draft") errors.push(`Unreviewed objective must remain draft: ${objective.id}`);
  }

  for (const pillar of LEARNING_PILLARS) {
    if (getObjectivesForPillar(pillar.id).length === 0) errors.push(`Pillar has no objectives: ${pillar.id}`);
  }

  return { valid: errors.length === 0, errors };
}
