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
// Translation states: draft = copy exists; reviewed = an independent reviewer is recorded; approved = owner sign-off on a recorded review.
export type TranslationState = "not-started" | "draft" | "reviewed" | "approved";
export type MediaRightsState = "pending" | "cleared" | "rejected";

export type ActivityMedia = {
  assetId: string;
  mediaType: "image" | "audio" | "video";
  purpose: string;
  rightsState: MediaRightsState;
};

export type OfflineExtensionReviewState = "draft" | "in-review" | "approved" | "published";
export type OfflineExtension = {
  version: number;
  status: OfflineExtensionReviewState;
  estimatedMinutes: number;
  preparation: string;
  materials: string[];
  noMaterialAlternative: string;
  steps: string[];
  safetyNotes: string[];
  inclusiveAlternatives: string[];
  reflectionPrompts: string[];
  translations: Record<LearningLocale, TranslationState>;
  review: { educational: ActivityReviewState; language: ActivityReviewState; safety: ActivityReviewState; accessibility: ActivityReviewState };
};

export type LearningActivity = {
  offlineExtension?: OfflineExtension;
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
    id: "activity-sound-hunt-001", version: 2, kind: "listening-speaking",
    title: "The Little Sound Hunt", summary: "Explore a familiar sound with a grown-up and connect it with a picture.",
    ageBands: ["2-3"], pillarId: "language-literacy", objectiveIds: ["lang-listen-01", "lang-vocab-01"],
    prerequisiteSkills: [], difficulty: "introductory", estimatedMinutes: 3,
    learningIntent: "Invite attention to one calm, familiar sound and connect it with a named object, with an adult supporting the experience.",
    successCriteria: ["The child may attend, look, point, gesture or choose a matching picture; speech is not required."],
    materials: ["Two clear digital picture choices", "A grown-up who can gently imitate a familiar sound or name the object"],
    interaction: { mode: "listen-respond", description: "A grown-up makes a gentle bird sound or says the sound aloud; the child may point to or tap a matching picture." },
    childInstructions: ["Listen with a grown-up.", "Which picture might match the sound?", "You can point, look, gesture or simply listen."],
    audioGuidance: "No recorded audio is used in this prototype. A grown-up may make a quiet, predictable sound; avoid sudden, loud or startling sounds. A picture-naming alternative is available but is not evidence of auditory listening.",
    demo: { description: "Model one calm sound and give the child time to respond.", example: "A grown-up gently says 'tweet-tweet' and shows a bird picture." },
    feedback: { encouragement: "You explored the sound together.", invitation: "Would you like to hear or make the sound again?", scaffold: "Let's look at the two pictures together." },
    hint: "Repeat the gentle sound once or name the two picture choices without pressure.",
    retryPolicy: "Offer one calm repeat, a quiet picture-naming alternative or stopping; no score or penalty.",
    completionCriteria: "The child may listen, look, point, gesture, explore with a grown-up or stop at any time.",
    accessibilityAlternatives: ["Offer a quiet picture-naming pathway, clearly separate from the listening objective.", "Allow pointing, gaze, gesture or caregiver-assisted selection.", "Keep sound optional, predictable and adult-controlled."],
    offlineExtension: {
      version: 1, status: "draft", estimatedMinutes: 3,
      preparation: "Choose a familiar, comfortable room or another familiar place where a grown-up can stay with the child. Keep sounds gentle and predictable.",
      materials: [],
      noMaterialAlternative: "No materials are needed. The grown-up can name a familiar sound source or use a picture instead.",
      steps: ["Pause together and listen for one comfortable everyday sound, or let the grown-up name a familiar sound source.", "Invite the child to look, point, gesture, name or simply listen.", "If the child wishes, find a safe, visible source of the sound together while staying with the grown-up."],
      safetyNotes: ["A grown-up stays with the child throughout.", "Do not use sudden, loud or startling sounds; stop if the child is uncomfortable.", "Do not approach roads, machinery, unfamiliar animals or other sound sources that may be unsafe.", "No recording or microphone use is needed."],
      inclusiveAlternatives: ["Use a picture or name the source instead of listening; this is a vocabulary alternative, not a listening assessment.", "Accept gaze, pointing, gesture, speech or quiet observation.", "The child may remain seated, pause or stop."],
      reflectionPrompts: ["What did you notice?", "Would you like to look for another sound, or finish here?"],
      translations: { en: "draft", ar: "draft", id: "draft" },
      review: { educational: "draft", language: "draft", safety: "draft", accessibility: "draft" }
    },
    media: [],
    translations: { en: "draft", ar: "draft", id: "draft" },
    review: { educational: "draft", language: "draft", safety: "draft", accessibility: "draft" }
  },
  {
    id: "activity-count-the-fruit-001", version: 2, kind: "interactive-game",
    title: "Count the Fruit", summary: "Touch each of three pictured apples once, then count the group together.",
    ageBands: ["3-4"], pillarId: "mathematics-logic", objectiveIds: ["math-count-01", "math-quantity-01"],
    prerequisiteSkills: ["Recognising a few familiar pictures"], difficulty: "introductory", estimatedMinutes: 4,
    learningIntent: "Practise one-to-one correspondence by attending to each item once and connecting the count with the total group.",
    successCriteria: ["The child explores counting each pictured apple once, with adult support or an accessible response alternative if helpful."],
    materials: ["Three large digital apple illustrations; no physical food or loose objects are required"],
    interaction: { mode: "tap-choice", description: "Touch each of three large pictured apples once; a grown-up may point to each apple or count aloud. Dragging is not required." },
    childInstructions: ["Let's count together.", "Touch or point to each apple once.", "How many apples did we count?"],
    audioGuidance: "A grown-up may count slowly and leave time between items. The child may respond by touch, gaze, gesture or shared counting.",
    demo: { description: "Model touching each pictured apple once, in order.", example: "Touch one apple and say 'one', then the next and say 'two', then the last and say 'three'." },
    feedback: { encouragement: "We counted the apples together.", invitation: "Would you like to count them once more?", scaffold: "Let's touch each apple once, slowly." },
    hint: "Point to each apple in sequence and say one number for each item.",
    retryPolicy: "Invite shared counting again without marking a response as failure or using a score.",
    completionCriteria: "The child may count, watch, point, gesture or stop; no timed completion is expected.",
    accessibilityAlternatives: ["Use large, clearly separated pictures and visible focus.", "Allow caregiver-assisted pointing, gaze or spoken counting.", "Do not require dragging or precise movement."],
    offlineExtension: {
      version: 1, status: "draft", estimatedMinutes: 4,
      preparation: "A grown-up may choose a few large, familiar, age-safe household objects. Check every object first and keep it within reach.",
      materials: ["Optional large, non-breakable household objects selected by a grown-up; no food is required."],
      noMaterialAlternative: "Count large objects in a picture, point to visible objects in the room, or count together using fingers with adult support.",
      steps: ["Choose up to three large, safe objects or use objects visible in a picture.", "Point to each object once while counting slowly together.", "Ask how many objects were counted, or simply enjoy counting together."],
      safetyNotes: ["A grown-up selects and supervises all objects.", "Do not use small parts, coins, beads, food pieces or anything that could be a choking hazard.", "Do not ask the child to taste or handle food."],
      inclusiveAlternatives: ["The child may watch, use gaze, point, gesture or count aloud.", "A grown-up can move or point to objects for a child who prefers not to touch them.", "Use a picture-based or spoken counting alternative."],
      reflectionPrompts: ["Which object did we count first?", "Would you like to count them another way?"],
      translations: { en: "draft", ar: "draft", id: "draft" },
      review: { educational: "draft", language: "draft", safety: "draft", accessibility: "draft" }
    },
    media: [],
    translations: { en: "draft", ar: "draft", id: "draft" },
    review: { educational: "draft", language: "draft", safety: "draft", accessibility: "draft" }
  },
  {
    id: "activity-imagine-a-garden-001", version: 2, kind: "creative-open-ended",
    title: "Imagine a Garden", summary: "Explore an open-ended garden idea by choosing, arranging or describing anything you imagine.",
    ageBands: ["4-5"], pillarId: "creativity-expression", objectiveIds: ["creative-mark-01", "creative-express-01"],
    prerequisiteSkills: [], difficulty: "developing", estimatedMinutes: 5,
    learningIntent: "Encourage open-ended creative expression and optional communication about a chosen idea.",
    successCriteria: ["The child explores or communicates an idea through choosing, pointing, gesture, speech, arranging or caregiver-supported participation; sharing is optional."],
    materials: ["Large digital choice elements", "Optional paper and age-appropriate drawing materials selected and supervised by a grown-up"],
    interaction: { mode: "create", description: "Choose any combination of large digital elements; the child may also imagine, point, describe or create on paper with a grown-up." },
    childInstructions: ["What might you like in your garden?", "Choose, point, imagine or make your own idea.", "You can finish whenever you like."],
    audioGuidance: "Use optional open prompts and follow the child's idea. Do not direct the child towards a single expected picture.",
    demo: { description: "Show how to select one element, then invite the child to choose freely.", example: "A garden might have a flower, a tree, a butterfly, or something completely different." },
    feedback: { encouragement: "You explored your own idea.", invitation: "Would you like to add something or finish here?", scaffold: "You can show, point, imagine or tell a grown-up about it." },
    hint: "Offer an optional idea such as a flower, tree, butterfly or path without implying that any choice is required.",
    retryPolicy: "No retry requirement; the child may change, add to or leave the creation freely.",
    completionCriteria: "The child may explore, create, share, finish or leave at any time. Choices are held only in the current page state and are not saved, uploaded or shared.",
    accessibilityAlternatives: ["Use large selectable elements instead of precision drawing.", "Allow pointing, gaze, speech or caregiver-assisted selection.", "Provide an offline paper alternative with adult-selected, age-appropriate materials."],
    offlineExtension: {
      version: 1, status: "draft", estimatedMinutes: 5,
      preparation: "Invite the child to imagine a garden together. Paper and drawing are optional; no physical gardening materials are needed.",
      materials: ["Optional paper and age-appropriate drawing materials selected and supervised by a grown-up."],
      noMaterialAlternative: "Imagine or describe a garden together, or point to features in a suitable picture.",
      steps: ["Ask what the child might like to see in an imagined garden.", "Invite the child to draw, describe, gesture, point or simply imagine any idea.", "Follow the child's ideas without correcting or requiring a finished picture.", "Offer to add another idea or finish whenever the child is ready."],
      safetyNotes: ["Drawing materials are optional and must be selected and supervised by a grown-up.", "Do not require handling seeds, soil, fertiliser, tools, unknown plants or small loose craft parts."],
      inclusiveAlternatives: ["Offer conversation, pointing, gaze or caregiver-assisted drawing instead of independent drawing.", "The child may observe, imagine silently, pause or stop.", "Use large, easy-to-handle materials only if the grown-up has checked them."],
      reflectionPrompts: ["What would you like in your garden?", "Would you like to tell me about one idea?"],
      translations: { en: "draft", ar: "draft", id: "draft" },
      review: { educational: "draft", language: "draft", safety: "draft", accessibility: "draft" }
    },
    media: [],
    translations: { en: "draft", ar: "draft", id: "draft" },
    review: { educational: "draft", language: "draft", safety: "draft", accessibility: "draft" }
  },
  {
    id: "activity-seed-to-plant-001", version: 2, kind: "interactive-game",
    title: "From Seed to Plant", summary: "Explore a still-picture sequence showing a seed beginning to grow into a young plant.",
    ageBands: ["4-5"], pillarId: "science-discovery", objectiveIds: ["science-observe-01"],
    prerequisiteSkills: [], difficulty: "developing", estimatedMinutes: 4,
    learningIntent: "Support noticing visible changes across a simple sequence of plant growth pictures.",
    successCriteria: ["The child may notice, point to, name or gesture towards one visible change; this does not by itself demonstrate understanding of the cause of growth."],
    materials: ["Four-step digital still-picture sequence", "Optional observation of an established plant with a grown-up; no loose seeds or small parts"],
    interaction: { mode: "watch-and-do", description: "Move through four still pictures at the child's pace, then optionally notice a plant with a grown-up." },
    childInstructions: ["Look at the pictures together.", "What looks different?", "You can point, tell a grown-up or just look."],
    audioGuidance: "A grown-up may read the short descriptions aloud. No video or autoplay is used.",
    demo: { description: "Model noticing one visible change without asking the child to explain its cause.", example: "The first picture shows a seed; a later picture shows a small root." },
    feedback: { encouragement: "You noticed a change.", invitation: "Would you like to look at the pictures again?", scaffold: "Let's compare two pictures together." },
    hint: "Compare the seed picture with the picture showing a root or shoot.",
    retryPolicy: "Move between pictures only by choice; no timed sequence or score.",
    completionCriteria: "The child may look, point, notice a change or stop. A grown-up prepares and supervises any real-world observation.",
    accessibilityAlternatives: ["Provide text descriptions for each picture and caregiver narration.", "Use clear high-contrast illustrations and simple controls.", "Do not require handling seeds, soil, tools or small objects."],
    offlineExtension: {
      version: 1, status: "draft", estimatedMinutes: 4,
      preparation: "Choose a picture of a plant or an established plant that a grown-up can show safely. The child does not need to handle it.",
      materials: ["Optional picture of a plant or an established plant observed with a grown-up."],
      noMaterialAlternative: "Talk about the four pictures already shown in the digital activity, or imagine how a plant might change.",
      steps: ["Look together at a picture or an established plant.", "Invite the child to notice a visible feature such as a leaf, stem or colour.", "Compare what is visible now with one of the growth pictures.", "Let the child point, describe, ask a question or finish."],
      safetyNotes: ["A grown-up selects the plant and supervises the observation.", "Do not handle loose seeds, small parts, soil additives, fertiliser, tools or unknown plants.", "Do not taste any plant or plant part."],
      inclusiveAlternatives: ["Use a clear picture and spoken description instead of touching or approaching a plant.", "Accept looking, pointing, gesture or caregiver narration.", "The child may remain seated and stop at any time."],
      reflectionPrompts: ["What looks different?", "What part of the plant did you notice?"],
      translations: { en: "draft", ar: "draft", id: "draft" },
      review: { educational: "draft", language: "draft", safety: "draft", accessibility: "draft" }
    },
    media: [],
    translations: { en: "draft", ar: "draft", id: "draft" },
    review: { educational: "draft", language: "draft", safety: "draft", accessibility: "draft" }
  },
  {
    id: "activity-kindness-cards-001", version: 2, kind: "parent-child-offline",
    title: "A Kindness Moment", summary: "Explore different feelings and caring possibilities in a simple conversation with a grown-up.",
    ageBands: ["3-4", "4-5"], pillarId: "social-emotional", objectiveIds: ["social-emotion-01", "social-empathy-01"],
    prerequisiteSkills: [], difficulty: "introductory", estimatedMinutes: 4,
    learningIntent: "Invite children to consider that people may have different feelings and that several caring responses may be possible.",
    successCriteria: ["The child may notice a possible feeling, consider a response, listen, gesture, speak or choose not to answer; no single interpretation or response is required."],
    materials: ["A short spoken or written everyday scenario", "A familiar grown-up"],
    interaction: { mode: "offline-with-caregiver", description: "Discuss a simple scenario; the child may explore feelings and possible responses through words, pointing, gesture or listening." },
    childInstructions: ["How might someone feel?", "What could someone do?", "It is okay to be unsure, listen or stop."],
    audioGuidance: "A grown-up reads the scenario gently and accepts different interpretations, silence or no response.",
    demo: { description: "Model more than one possible feeling and response, including asking a trusted adult for help.", example: "When blocks fall, someone might feel sad, surprised or frustrated. They might ask for help, wait nearby or take a pause." },
    feedback: { encouragement: "Thank you for thinking about it together.", invitation: "There may be another possibility. Would you like to explore it?", scaffold: "A trusted grown-up can help; you do not have to solve the problem." },
    hint: "Offer more than one possible feeling and remind the child that not answering is okay.",
    retryPolicy: "Keep the conversation optional and non-judgemental; never request personal disclosure.",
    completionCriteria: "End whenever the child or caregiver is ready. The child is not responsible for fixing another person's feelings or intervening.",
    accessibilityAlternatives: ["Accept speech, gesture, pointing, listening or silence.", "The grown-up can read or describe the scenario without an image.", "Offer a pause or stop at any time."],
    offlineExtension: {
      version: 1, status: "draft", estimatedMinutes: 4,
      preparation: "A grown-up may revisit the simple blocks scenario or choose a neutral everyday example. Keep the conversation brief and optional.",
      materials: [],
      noMaterialAlternative: "No materials are needed. The grown-up can describe the scenario or simply talk about different ways people may feel.",
      steps: ["The grown-up describes the blocks scenario in a calm, neutral way.", "Invite the child to consider one or more possible feelings, or to listen without answering.", "Offer possible responses such as asking whether help is wanted, giving space or asking a trusted grown-up.", "Thank the child for exploring the idea together and finish whenever either person is ready."],
      safetyNotes: ["Do not ask the child to disclose a personal experience or identify a real person.", "The child is not responsible for fixing another person's feelings or intervening.", "Accept silence, uncertainty, a different interpretation or stopping."],
      inclusiveAlternatives: ["Use pictures, gesture, pointing, speech or listening.", "The grown-up may model more than one possible feeling without presenting one correct answer.", "Skip the reflection or end the activity whenever the child wishes."],
      reflectionPrompts: ["What are some ways someone might feel?", "Who could help if someone needs support?"],
      translations: { en: "draft", ar: "draft", id: "draft" },
      review: { educational: "draft", language: "draft", safety: "draft", accessibility: "draft" }
    },
    media: [],
    translations: { en: "draft", ar: "draft", id: "draft" },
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
    if (activity.offlineExtension) {
      const extension = activity.offlineExtension;
      if (!Number.isInteger(extension.version) || extension.version < 1) errors.push(`Invalid offline extension version: ${activity.id}`);
      if (extension.estimatedMinutes < 1 || extension.estimatedMinutes > 20) errors.push(`Offline extension duration outside child-friendly bounds: ${activity.id}`);
      if (!extension.preparation.trim() || !extension.noMaterialAlternative.trim()) errors.push(`Missing offline preparation or no-material alternative: ${activity.id}`);
      if (extension.steps.length < 2 || extension.steps.some((step) => !step.trim())) errors.push(`Incomplete offline steps: ${activity.id}`);
      if (extension.safetyNotes.length === 0 || extension.safetyNotes.some((note) => !note.trim())) errors.push(`Missing offline safety notes: ${activity.id}`);
      if (extension.inclusiveAlternatives.length === 0 || extension.inclusiveAlternatives.some((alternative) => !alternative.trim())) errors.push(`Missing offline inclusion alternatives: ${activity.id}`);
      if (extension.reflectionPrompts.some((prompt) => !prompt.trim())) errors.push(`Invalid offline reflection prompt: ${activity.id}`);
      if (extension.status === "published" && (Object.values(extension.review).some((state) => state !== "approved" && state !== "published") || Object.values(extension.translations).some((state) => state !== "approved"))) {
        errors.push(`Published offline extension has incomplete review or translations: ${activity.id}`);
      }
      if (Object.values(extension.translations).some((state) => state === "approved") && extension.review.language !== "approved" && extension.review.language !== "published") {
        errors.push(`Approved offline translation without language review: ${activity.id}`);
      }
    }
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
