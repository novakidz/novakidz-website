import { LEARNING_OBJECTIVES } from "./learning-catalogue";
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
  feedback: { encouragement: string; invitation: string; scaffold: string };
  hint: string;
  retryPolicy: string;
  completionCriteria: string;
  accessibilityAlternatives: string[];
  storyContent?: { pages: string[]; conversationPrompts: string[] };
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
    feedback: { encouragement: "You found it!", invitation: "Would you like to listen again?", scaffold: "Let's look at the pictures together." },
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
    materials: ["Digital fruit illustrations as the default", "Optional large, clean counters selected and supervised by a grown-up; no loose small objects or food is required"],
    interaction: { mode: "tap-choice", description: "Touch or highlight each pictured fruit once while counting together. A grown-up may point to each item; dragging is not required." },
    childInstructions: ["Let's count together.", "Touch or point to each fruit once.", "Would you like to count with me?"],
    audioGuidance: "Speak slowly and leave time for the child to respond.",
    demo: { description: "Model counting each object once.", example: "Touch one apple and say 'one' before moving to the next." },
    feedback: { encouragement: "You counted them together!", invitation: "Would you like to count together?", scaffold: "Let's touch each fruit once, slowly." },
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
    successCriteria: ["The child explores or makes a creative choice through drawing, arranging, pointing, gesture, speech or caregiver-supported participation; sharing is optional."],
    materials: ["Digital large-shape and simple-mark tools", "Optional paper and age-appropriate, non-toxic drawing materials used with a grown-up"],
    interaction: { mode: "create", description: "Arrange large selectable elements or make simple marks; an offline paper version is optional. There is no required finished picture." },
    childInstructions: ["What might grow in your garden?", "Make your own garden."],
    audioGuidance: "Offer optional prompts; do not direct the child toward one expected picture.",
    demo: { description: "Show how to place one item, then invite free creation.", example: "Add one flower, then choose what else belongs in the garden." },
    feedback: { encouragement: "You made your own idea!", invitation: "Would you like to add something else?", scaffold: "You can show, point to or tell me about your garden." },
    hint: "Offer an optional prompt such as a flower, tree, insect or path.",
    retryPolicy: "No retry requirement; the child may change or finish the creation freely.",
    completionCriteria: "The child may explore, create, share, finish or leave at any time. Artwork is not uploaded, stored as a child profile or shared in this prototype.",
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
    feedback: { encouragement: "You noticed a change!", invitation: "Would you like to look at the pictures again?", scaffold: "Let's compare the first and last pictures together." },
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
    successCriteria: ["The child may explore a possible feeling, consider a caring response, communicate through words or gestures, listen, or choose not to answer; no single response is required."],
    materials: ["Optional illustrated situation card", "A familiar grown-up; the activity can be completed without an image"],
    interaction: { mode: "offline-with-caregiver", description: "Discuss a short scenario together; the child may speak, point, gesture or simply listen." },
    childInstructions: ["How might someone feel?", "What are a few things someone could do?", "It is okay to say you are not sure or just listen."],
    audioGuidance: "Caregiver reads the scenario and accepts words, gestures, pointing or silence.",
    demo: { description: "Offer more than one possible interpretation and make clear that asking a trusted grown-up for help is also an option.", example: "When blocks fall, someone might feel upset, surprised or something else. They could ask for help, pick them up together or take a pause." },
    feedback: { encouragement: "That is a thoughtful idea.", invitation: "What else might someone feel or do?", scaffold: "We can think of a few possibilities together." },
    hint: "Name two possible feelings without insisting on one answer.",
    retryPolicy: "Keep the conversation gentle and optional; do not require disclosure of personal experiences.",
    completionCriteria: "End when the child or caregiver is ready. The child is not responsible for fixing another person's feelings and may choose not to answer; there is no scored result or personal disclosure request.",
    accessibilityAlternatives: ["Use picture choices or gestures.", "Allow the caregiver to describe the situation aloud."],
    media: [{ assetId: "kindness-situation-card", mediaType: "image", purpose: "Optional scenario illustration", rightsState: "pending" }],
    translations: { en: "draft", ar: "not-started", id: "not-started" },
    review: { educational: "draft", language: "draft", safety: "draft", accessibility: "draft" }
  },
  {
    id: "activity-story-picture-detective-001", version: 1, kind: "story-read-along",
    title: "The Picture Detective", summary: "Explore a short picture story and talk about a character, place or event.",
    ageBands: ["3-4", "4-5"], pillarId: "language-literacy", objectiveIds: ["lang-story-01", "lang-vocab-01"],
    prerequisiteSkills: [], difficulty: "developing", estimatedMinutes: 4,
    learningIntent: "Support story attention, vocabulary and simple responses to familiar events.",
    successCriteria: ["The child points to, names or describes one character, object or event."],
    materials: ["A short illustrated story with a small number of pages"],
    interaction: { mode: "read-along", description: "An adult or narrator reads a short page, pauses, and invites the child to notice a picture." },
    childInstructions: ["Let's look at the pictures.", "What do you notice?", "Can you find the character?"],
    storyContent: {
      pages: ["A little bird sits in a tree.", "It sees a puddle below and hops closer.", "The bird takes a drink, then flies back to its branch."],
      conversationPrompts: ["What can you see in the picture?", "Where did the bird go?", "What happened next?"]
    },
    audioGuidance: "Read slowly, describe illustrations when helpful and leave time for responses.",
    demo: { description: "Model noticing one visible detail.", example: "I can see a small red bird in the tree." },
    feedback: { encouragement: "You noticed something in the story!", invitation: "What else do you notice?", scaffold: "Let's look at the picture together." },
    hint: "Offer two visible details to notice without requiring a spoken answer.",
    retryPolicy: "Repeat a page or move on; accept pointing, gesture, speech or shared attention.",
    completionCriteria: "Finish the short story or stop whenever the child is ready.",
    accessibilityAlternatives: ["Provide large clear illustrations.", "Allow caregiver narration, pointing or gesture instead of speech."],
    media: [{ assetId: "picture-detective-story-art", mediaType: "image", purpose: "Illustrated story pages; rights review required", rightsState: "pending" }],
    translations: { en: "draft", ar: "not-started", id: "not-started" },
    review: { educational: "draft", language: "draft", safety: "draft", accessibility: "draft" }
  },
  {
    id: "activity-pattern-parade-001", version: 1, kind: "interactive-game",
    title: "The Pattern Parade", summary: "Continue a short repeating pattern using familiar colours, shapes or sounds.",
    ageBands: ["3-4", "4-5"], pillarId: "mathematics-logic", objectiveIds: ["math-pattern-01"],
    prerequisiteSkills: ["Noticing two familiar objects or sounds"], difficulty: "developing", estimatedMinutes: 4,
    learningIntent: "Explore repetition and predict what may come next in a simple sequence.",
    successCriteria: ["The child chooses or creates a possible next item in a repeating sequence, with support if needed."],
    materials: ["Large picture tiles or safe everyday objects with an adult"],
    interaction: { mode: "tap-choice", description: "Look at a short AB pattern and choose or place an item that continues it." },
    childInstructions: ["Look at the shapes or colours.", "What might come next?", "Let's make a pattern together."],
    audioGuidance: "Name each item in order and pause before the next position; describe shape or position as well as colour.",
    demo: { description: "Model a short AB sequence, then offer a longer repeating sequence only when the child is ready.", example: "Circle, square, circle... what could come next?" },
    feedback: { encouragement: "You spotted the repeating pattern!", invitation: "Would you like to look at what repeats?", scaffold: "Let's say the sequence together and see what might come next." },
    hint: "Repeat the sequence aloud and point to the repeating shapes or positions; offer two choices without relying on colour alone.",
    retryPolicy: "Offer a shorter two-choice pattern or build it together without penalty.",
    completionCriteria: "Explore one sequence or create a short pattern; no timed completion.",
    accessibilityAlternatives: ["Use distinct shapes as well as colours.", "Allow pointing, spoken choices or physical object placement."],
    media: [{ assetId: "pattern-parade-tiles", mediaType: "image", purpose: "High-contrast pattern tiles; rights review required", rightsState: "pending" }],
    translations: { en: "draft", ar: "not-started", id: "not-started" },
    review: { educational: "draft", language: "draft", safety: "draft", accessibility: "draft" }
  },
  {
    id: "activity-imagination-theatre-001", version: 1, kind: "creative-open-ended",
    title: "A Little Imagination Theatre", summary: "Invent a tiny story using a character, a place and an idea of your own.",
    ageBands: ["3-4", "4-5"], pillarId: "creativity-expression", objectiveIds: ["creative-imagine-01", "creative-express-01"],
    prerequisiteSkills: [], difficulty: "developing", estimatedMinutes: 5,
    learningIntent: "Encourage imaginative play and expression without a fixed story or correct answer.",
    successCriteria: ["The child adds an idea, action, sound, gesture or choice to an imagined scene."],
    materials: ["Optional toy, drawing paper or simple picture prompts"],
    interaction: { mode: "create", description: "Choose or imagine a character and place, then add any action or event." },
    childInstructions: ["Who is in your story?", "Where are they?", "What happens next?"],
    audioGuidance: "Use open prompts and follow the child's idea rather than correcting or taking over.",
    demo: { description: "Model a very short pretend scene.", example: "A little turtle visits a garden and finds a friend." },
    feedback: { encouragement: "You created your own story!", invitation: "Would you like to add another idea?", scaffold: "You can show, draw, act or tell your story in your own way." },
    hint: "Offer optional prompts such as an animal, a place or a surprising sound.",
    retryPolicy: "No retry requirement; the child can change the story or stop at any time.",
    completionCriteria: "The child chooses to share, act out, draw or simply imagine a scene.",
    accessibilityAlternatives: ["Accept gestures, sounds, drawing or caregiver-supported choices.", "Offer picture prompts without requiring speech."],
    media: [{ assetId: "imagination-theatre-prompts", mediaType: "image", purpose: "Optional character and place prompts; rights review required", rightsState: "pending" }],
    translations: { en: "draft", ar: "not-started", id: "not-started" },
    review: { educational: "draft", language: "draft", safety: "draft", accessibility: "draft" }
  },
  {
    id: "activity-materials-detective-001", version: 1, kind: "parent-child-offline",
    title: "Everyday Materials Detective", summary: "With a grown-up, notice how safe everyday objects feel and group them by one visible or touchable feature.",
    ageBands: ["3-4", "4-5"], pillarId: "science-discovery", objectiveIds: ["science-material-01", "science-observe-01"],
    prerequisiteSkills: [], difficulty: "developing", estimatedMinutes: 5,
    learningIntent: "Encourage observation and simple descriptions of familiar material properties.",
    successCriteria: ["The child notices or communicates one property such as soft, hard, smooth or rough."],
    materials: ["A few large, clean, non-breakable objects checked and selected by an adult; no small detachable parts, sharp edges, choking hazards, glass, toxic substances or hot surfaces"],
    interaction: { mode: "offline-with-caregiver", description: "A grown-up checks and selects safe objects, stays within reach and invites the child to compare one property." },
    childInstructions: ["Let's look at these things.", "Which one looks or feels soft?", "What is different?"],
    audioGuidance: "The grown-up checks every object and stays with the child. Never taste, smell objects closely or put them in the mouth; touching is optional and a visual-only comparison is always available.",
    demo: { description: "Model comparing two safe objects.", example: "This cloth feels soft. This wooden block feels hard." },
    feedback: { encouragement: "You noticed how they are different!", invitation: "Would you like to compare another feature?", scaffold: "Let's look at or describe the two objects together." },
    hint: "Compare only two objects and name one property at a time.",
    retryPolicy: "Keep exploration optional; the adult handles object selection and supervision.",
    completionCriteria: "Finish after one comparison or whenever the child loses interest.",
    accessibilityAlternatives: ["Use visual comparisons if touch is not preferred.", "Accept pointing, gestures or caregiver-described observations."],
    media: [],
    translations: { en: "draft", ar: "not-started", id: "not-started" },
    review: { educational: "draft", language: "draft", safety: "draft", accessibility: "draft" }
  },
  {
    id: "activity-taking-turns-together-001", version: 1, kind: "parent-child-offline",
    title: "Let's Take Turns", summary: "Play a short, familiar back-and-forth game with a grown-up and practise waiting and taking a turn.",
    ageBands: ["2-3", "3-4", "4-5"], pillarId: "social-emotional", objectiveIds: ["social-cooperate-01", "social-emotion-01"],
    prerequisiteSkills: [], difficulty: "introductory", estimatedMinutes: 3,
    learningIntent: "Offer a gentle shared experience of turn-taking with adult support.",
    successCriteria: ["The child participates in a turn, watches a turn or communicates readiness in any way."],
    materials: ["A soft ball, large blocks or another familiar item checked by a grown-up; avoid small detachable parts"],
    interaction: { mode: "offline-with-caregiver", description: "A grown-up models a brief back-and-forth exchange and lets the child choose whether to join, watch or stop." },
    childInstructions: ["My turn.", "Your turn.", "Would you like a turn or would you like to watch?"],
    audioGuidance: "Use a warm, predictable phrase for each turn and allow generous waiting time; never insist on waiting or handing over a valued object.",
    demo: { description: "Model one short exchange.", example: "The adult rolls a soft ball, pauses, then invites the child to roll it back." },
    feedback: { encouragement: "We played together!", invitation: "Would you like to join, watch or stop?", scaffold: "We can pause or try another way whenever you like." },
    hint: "Make the activity shorter and let the child choose whether to join.",
    retryPolicy: "Never force waiting or sharing; pause or stop if the child is uncomfortable.",
    completionCriteria: "End after a few exchanges, while watching together, or whenever the child or grown-up is ready; joining is always optional and there is no scored result.",
    accessibilityAlternatives: ["Use eye gaze, gesture or assisted movement as participation.", "Choose an accessible object and adapt the pace to the child."],
    media: [],
    translations: { en: "draft", ar: "not-started", id: "not-started" },
    review: { educational: "draft", language: "draft", safety: "draft", accessibility: "draft" }
  },
];

export function validateActivityLibrary(activities: readonly LearningActivity[] = DRAFT_ACTIVITIES) {
  const ids = new Set<string>();
  const errors: string[] = [];
  const validPillars: LearningPillarId[] = [
    "language-literacy", "mathematics-logic", "creativity-expression", "science-discovery", "social-emotional"
  ];
  const objectivesById = new Map(LEARNING_OBJECTIVES.map((objective) => [objective.id, objective] as const));

  for (const activity of activities) {
    if (ids.has(activity.id)) errors.push(`Duplicate activity ID: ${activity.id}`);
    ids.add(activity.id);
    if (!activity.id.trim()) errors.push("Activity ID is required");
    if (!Number.isInteger(activity.version) || activity.version < 1) errors.push(`Invalid version: ${activity.id}`);
    if (!validPillars.includes(activity.pillarId)) errors.push(`Unknown pillar: ${activity.id}`);
    if (activity.objectiveIds.length === 0 || activity.objectiveIds.some((id) => !objectivesById.has(id))) errors.push(`Invalid objective links: ${activity.id}`);
    for (const objectiveId of activity.objectiveIds) {
      const objective = objectivesById.get(objectiveId);
      if (objective && activity.ageBands.some((ageBand) => !objective.ageBands.includes(ageBand))) {
        errors.push(`Objective age-band mismatch: ${activity.id} -> ${objectiveId}`);
      }
    }
    if (activity.storyContent && (activity.storyContent.pages.length === 0 || activity.storyContent.conversationPrompts.length === 0)) {
      errors.push(`Incomplete story content: ${activity.id}`);
    }
    if (activity.ageBands.length === 0) errors.push(`Missing age bands: ${activity.id}`);
    if (activity.estimatedMinutes < 1 || activity.estimatedMinutes > 20) errors.push(`Duration outside child-friendly bounds: ${activity.id}`);
    if (!activity.title.trim() || !activity.summary.trim() || !activity.learningIntent.trim()) errors.push(`Missing core description: ${activity.id}`);
    const feedbackKeys = Object.keys(activity.feedback).sort().join(",");
    if (feedbackKeys !== "encouragement,invitation,scaffold" || Object.values(activity.feedback).some((message) => !message.trim())) errors.push(`Invalid supportive feedback contract: ${activity.id}`);
    if (activity.childInstructions.length === 0 || activity.successCriteria.length === 0) errors.push(`Missing instructions or success criteria: ${activity.id}`);
    if (activity.accessibilityAlternatives.length === 0) errors.push(`Missing accessibility alternatives: ${activity.id}`);
    const isPublished = Object.values(activity.review).some((state) => state === "published");
    if (isPublished && Object.values(activity.review).some((state) => state !== "approved" && state !== "published")) {
      errors.push(`Published activity has incomplete review: ${activity.id}`);
    }
    if (isPublished && Object.values(activity.translations).some((state) => state !== "approved")) {
      errors.push(`Published activity has incomplete translations: ${activity.id}`);
    }
    if (isPublished && activity.media.some((asset) => asset.rightsState !== "cleared")) {
      errors.push(`Published activity has uncleared media: ${activity.id}`);
    }
    if (Object.values(activity.translations).some((state) => state === "approved") && activity.review.language !== "approved" && activity.review.language !== "published") {
      errors.push(`Approved translation without language review: ${activity.id}`);
    }
  }
  return { valid: errors.length === 0, errors };
}
