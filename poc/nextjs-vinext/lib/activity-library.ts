import type { AgeBand, LearningLocale, LearningPillarId } from "./learning-catalogue";

export type ActivityKind =
  | "interactive-game"
  | "story-read-along"
  | "purposeful-video"
  | "listening-speaking"
  | "letter-reading"
  | "creative-open-ended"
  | "parent-child-offline";

export type ActivityReviewState = "draft" | "in-review" | "approved" | "published";
export type TranslationState = "not-started" | "draft" | "reviewed" | "approved";
export type MediaRightsState = "pending" | "cleared" | "rejected";

export type ActivityMedia = {
  assetId: string;
  mediaType: "image" | "audio" | "video";
  purpose: string;
  rightsState: MediaRightsState;
};

export type LearningActivity = {
  id: string;
  version: number;
  kind: ActivityKind;
  title: string;
  summary: string;
  ageBands: AgeBand[];
  pillarId: LearningPillarId;
  objectiveIds: string[];
  prerequisiteSkills: string[];
  difficulty: "introductory" | "developing" | "extending";
  estimatedMinutes: number;
  learningIntent: string;
  successCriteria: string[];
  materials: string[];
  interaction: { mode: "tap-choice" | "listen-respond" | "read-along" | "create" | "watch-and-do" | "offline-with-caregiver"; description: string };
  childInstructions: string[];
  audioGuidance: string;
  demo: { description: string; example: string };
  feedback: { correct: string; incorrect: string; partial: string };
  hint: string;
  retryPolicy: string;
  completionCriteria: string;
  accessibilityAlternatives: string[];
  media: ActivityMedia[];
  translations: Record<LearningLocale, TranslationState>;
  review: { educational: ActivityReviewState; language: ActivityReviewState; safety: ActivityReviewState; accessibility: ActivityReviewState };
};

export const DRAFT_ACTIVITIES: readonly LearningActivity[] = [
  {
    id: "activity-sound-hunt-001", version: 1, kind: "story-read-along",
    title: "The Little Sound Hunt", summary: "Listen to familiar sounds and connect them with things in a simple picture story.",
    ageBands: ["2-3"], pillarId: "language-literacy", objectiveIds: ["lang-listen-01", "lang-vocab-01"],
    prerequisiteSkills: [], difficulty: "introductory", estimatedMinutes: 3,
    learningIntent: "Practise attending to familiar sounds and connecting a sound with a named object.",
    successCriteria: ["The child shows attention to a sound or selects a matching familiar picture."],
    materials: ["Illustrated story cards", "Optional caregiver-read narration"],
    interaction: { mode: "listen-respond", description: "Hear a short sound, then point to or tap a matching picture; an adult can name the picture." },
    childInstructions: ["Listen carefully.", "Can you find what made that sound?"],
    audioGuidance: "Use a calm, short sound sample followed by a pause; caregiver narration is an alternative.",
    demo: { description: "Model one example before inviting a response.", example: "A bird sound is paired with a picture of a bird." },
    feedback: { correct: "You found it!", incorrect: "Let's listen once more.", partial: "Good listening. Let's look together." },
    hint: "Replay the sound and gently highlight two possible pictures.",
    retryPolicy: "Allow a calm replay or caregiver-supported choice; no score or penalty.",
    completionCriteria: "Finish the short story sequence or leave at any time without penalty.",
    accessibilityAlternatives: ["Offer picture-only matching with caregiver narration.", "Allow pointing or spoken answers instead of tapping."],
    media: [{ assetId: "sound-hunt-illustrations", mediaType: "image", purpose: "Picture choices", rightsState: "pending" }],
    translations: { en: "draft", ar: "not-started", id: "not-started" },
    review: { educational: "draft", language: "draft", safety: "draft", accessibility: "draft" }
  },
  {
    id: "activity-count-the-fruit-001", version: 1, kind: "interactive-game",
    title: "Count the Fruit", summary: "Count a small group of familiar fruit by touching or moving each item.",
    ageBands: ["3-4"], pillarId: "mathematics-logic", objectiveIds: ["math-count-01", "math-quantity-01"],
    prerequisiteSkills: ["Recognising a few familiar objects"], difficulty: "introductory", estimatedMinutes: 4,
    learningIntent: "Practise one-to-one counting with a small, visible group.",
    successCriteria: ["The child attempts to count each item once, with support where needed."],
    materials: ["Fruit illustrations or safe real fruit with an adult"],
    interaction: { mode: "tap-choice", description: "Touch or move each fruit while saying the number word." },
    childInstructions: ["Let's count together.", "Touch each fruit as we count."],
    audioGuidance: "Speak slowly and leave time for the child to respond.",
    demo: { description: "Model counting each object once.", example: "Touch one apple and say 'one' before moving to the next." },
    feedback: { correct: "You counted them together!", incorrect: "Let's try slowly, one at a time.", partial: "You're counting. Shall we finish together?" },
    hint: "Highlight the next fruit to count.",
    retryPolicy: "Offer a smaller group or count together; never mark the child as a failure.",
    completionCriteria: "The child completes or explores the small set with or without adult support.",
    accessibilityAlternatives: ["Use large high-contrast fruit pictures.", "Allow verbal counting or caregiver-assisted pointing."],
    media: [{ assetId: "fruit-counting-art", mediaType: "image", purpose: "Counting objects", rightsState: "pending" }],
    translations: { en: "draft", ar: "not-started", id: "not-started" },
    review: { educational: "draft", language: "draft", safety: "draft", accessibility: "draft" }
  },
  {
    id: "activity-imagine-a-garden-001", version: 1, kind: "creative-open-ended",
    title: "Imagine a Garden", summary: "Create a garden using shapes, colours or drawings and describe one choice.",
    ageBands: ["4-5"], pillarId: "creativity-expression", objectiveIds: ["creative-mark-01", "creative-express-01"],
    prerequisiteSkills: [], difficulty: "developing", estimatedMinutes: 6,
    learningIntent: "Encourage open-ended expression and communication about a creative choice.",
    successCriteria: ["The child makes at least one creative choice and may share or demonstrate an idea."],
    materials: ["Digital drawing surface or paper", "Crayons or approved drawing tools"],
    interaction: { mode: "create", description: "Arrange or draw garden elements without a single correct outcome." },
    childInstructions: ["What might grow in your garden?", "Make your own garden."],
    audioGuidance: "Offer optional prompts; do not direct the child toward one expected picture.",
    demo: { description: "Show how to place one item, then invite free creation.", example: "Add one flower, then choose what else belongs in the garden." },
    feedback: { correct: "You made your own idea!", incorrect: "There is no wrong garden. Try another idea if you like.", partial: "Tell me or show me about one part." },
    hint: "Offer an optional prompt such as a flower, tree, insect or path.",
    retryPolicy: "No retry requirement; the child may change or finish the creation freely.",
    completionCriteria: "The child chooses to finish, share or leave the activity.",
    accessibilityAlternatives: ["Offer large selectable shapes.", "Allow verbal description, pointing or caregiver-assisted drawing."],
    media: [{ assetId: "garden-creation-elements", mediaType: "image", purpose: "Optional creative elements", rightsState: "pending" }],
    translations: { en: "draft", ar: "not-started", id: "not-started" },
    review: { educational: "draft", language: "draft", safety: "draft", accessibility: "draft" }
  },
  {
    id: "activity-seed-to-plant-001", version: 1, kind: "purposeful-video",
    title: "From Seed to Plant", summary: "Watch a short introduction to how a seed grows, then observe a real seed or picture sequence with a grown-up.",
    ageBands: ["4-5"], pillarId: "science-discovery", objectiveIds: ["science-observe-01", "science-cause-01"],
    prerequisiteSkills: [], difficulty: "developing", estimatedMinutes: 5,
    learningIntent: "Introduce observation of plant growth and connect viewing to an active follow-up.",
    successCriteria: ["The child notices or points out one change between a seed and a growing plant."],
    materials: ["Short reviewed video", "Picture sequence or seed in a clear container", "Adult supervision"],
    interaction: { mode: "watch-and-do", description: "Watch a short clip, pause for a prompt, then observe a seed or picture sequence." },
    childInstructions: ["Watch what happens to the seed.", "What changed?", "Can you find the seed or plant?"],
    audioGuidance: "Narration should be brief, concrete and available as captions or caregiver-read text.",
    demo: { description: "Model noticing one visible change.", example: "Point out that a small root appears as the seed begins to grow." },
    feedback: { correct: "You noticed a change!", incorrect: "Let's look at the pictures again.", partial: "You spotted part of the change. Let's explore together." },
    hint: "Compare the first and last pictures and ask what looks different.",
    retryPolicy: "Replay only by choice; provide a still-image sequence as an alternative.",
    completionCriteria: "Complete the optional observation prompt; watching alone is not counted as demonstrating the objective.",
    accessibilityAlternatives: ["Provide captions and a still-image sequence.", "Offer audio description and caregiver narration.", "Do not autoplay or chain videos."],
    media: [{ assetId: "seed-to-plant-video-placeholder", mediaType: "video", purpose: "Purposeful learning introduction; source and licence must be approved before use", rightsState: "pending" }],
    translations: { en: "draft", ar: "not-started", id: "not-started" },
    review: { educational: "draft", language: "draft", safety: "draft", accessibility: "draft" }
  },
  {
    id: "activity-kindness-cards-001", version: 1, kind: "parent-child-offline",
    title: "A Kindness Moment", summary: "Look at a simple everyday situation with a grown-up and talk about one helpful response.",
    ageBands: ["3-4", "4-5"], pillarId: "social-emotional", objectiveIds: ["social-emotion-01", "social-empathy-01"],
    prerequisiteSkills: [], difficulty: "introductory", estimatedMinutes: 4,
    learningIntent: "Practise noticing a feeling and considering a caring response in a supported conversation.",
    successCriteria: ["The child identifies or communicates a possible feeling, or explores a caring response with an adult."],
    materials: ["Illustrated situation card", "A familiar grown-up"],
    interaction: { mode: "offline-with-caregiver", description: "Discuss a short scenario together; the child may speak, point, gesture or simply listen." },
    childInstructions: ["How might they feel?", "What could we do to help?"],
    audioGuidance: "Caregiver reads the scenario and accepts words, gestures, pointing or silence.",
    demo: { description: "Model more than one possible feeling or helpful response.", example: "A toy falls; someone may feel sad, and we could help pick it up." },
    feedback: { correct: "That is a thoughtful idea.", incorrect: "Let's think of another way together.", partial: "You noticed something. We can talk about it together." },
    hint: "Name two possible feelings without insisting on one answer.",
    retryPolicy: "Keep the conversation gentle and optional; do not require disclosure of personal experiences.",
    completionCriteria: "End when the child or caregiver is ready; there is no scored result.",
    accessibilityAlternatives: ["Use picture choices or gestures.", "Allow the caregiver to describe the situation aloud."],
    media: [{ assetId: "kindness-situation-card", mediaType: "image", purpose: "Optional scenario illustration", rightsState: "pending" }],
    translations: { en: "draft", ar: "not-started", id: "not-started" },
    review: { educational: "draft", language: "draft", safety: "draft", accessibility: "draft" }
  }
];

export function validateActivityLibrary(activities: readonly LearningActivity[] = DRAFT_ACTIVITIES) {
  const ids = new Set<string>();
  const errors: string[] = [];
  const validPillars: LearningPillarId[] = [
    "language-literacy", "mathematics-logic", "creativity-expression", "science-discovery", "social-emotional"
  ];
  const validObjectives = new Set([
    "lang-listen-01", "lang-vocab-01", "lang-story-01",
    "math-quantity-01", "math-count-01", "math-pattern-01",
    "creative-mark-01", "creative-imagine-01", "creative-express-01",
    "science-observe-01", "science-material-01", "science-cause-01",
    "social-emotion-01", "social-cooperate-01", "social-empathy-01"
  ]);

  for (const activity of activities) {
    if (ids.has(activity.id)) errors.push(`Duplicate activity ID: ${activity.id}`);
    ids.add(activity.id);
    if (!activity.id.trim()) errors.push("Activity ID is required");
    if (!Number.isInteger(activity.version) || activity.version < 1) errors.push(`Invalid version: ${activity.id}`);
    if (!validPillars.includes(activity.pillarId)) errors.push(`Unknown pillar: ${activity.id}`);
    if (activity.objectiveIds.length === 0 || activity.objectiveIds.some((id) => !validObjectives.has(id))) errors.push(`Invalid objective links: ${activity.id}`);
    if (activity.ageBands.length === 0) errors.push(`Missing age bands: ${activity.id}`);
    if (activity.estimatedMinutes < 1 || activity.estimatedMinutes > 20) errors.push(`Duration outside child-friendly bounds: ${activity.id}`);
    if (!activity.title.trim() || !activity.summary.trim() || !activity.learningIntent.trim()) errors.push(`Missing core description: ${activity.id}`);
    if (activity.childInstructions.length === 0 || activity.successCriteria.length === 0) errors.push(`Missing instructions or success criteria: ${activity.id}`);
    if (activity.accessibilityAlternatives.length === 0) errors.push(`Missing accessibility alternatives: ${activity.id}`);
    if (activity.media.some((asset) => asset.rightsState !== "cleared")) {
      if (activity.review.educational === "published") errors.push(`Published activity has uncleared media: ${activity.id}`);
    }
    if (Object.values(activity.review).some((state) => state === "published") && Object.values(activity.review).some((state) => state !== "approved" && state !== "published")) {
      errors.push(`Published activity has incomplete review: ${activity.id}`);
    }
    if (Object.values(activity.translations).some((state) => state === "approved") && activity.review.language !== "approved" && activity.review.language !== "published") {
      errors.push(`Approved translation without language review: ${activity.id}`);
    }
  }
  return { valid: errors.length === 0, errors };
}
