/**
 * ALL site facts and copy live here, sourced only from CLAUDE.md §5.
 * Do not add facts, metrics, dates, or links that are not in the brief.
 */

export type ProjectStatus = "Under review" | "Deployed" | "In progress" | "Complete";

export interface Project {
  title: string;
  summary: string;
  metric: string;
  status: ProjectStatus;
  statusDetail?: string;
  link?: string;
  /** thumbnail from the §5.1 asset manifest, where available */
  thumb?: string;
  /** featured cards span two columns in the weighted grid */
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "KISSAN",
    summary:
      "Offline-first XR framework with spatial memory, built for smallholder farmers. Crop health, answered as a traffic light.",
    metric: "5-page IEEE paper",
    status: "Under review",
    statusDetail: "ISMAR 2026 XRMemory Workshop · notification Jul 17",
    thumb: "/assets/kissan-fig1.png",
    featured: true,
  },
  {
    title: "Roman Urdu Sentiment Analyzer",
    summary:
      "Sentiment for the language millions actually type in. The first 150 sentences were labeled by hand.",
    metric: "82% accuracy",
    status: "Deployed",
    link: "https://huggingface.co/spaces/Tajwer/roman_urdu_sentiment",
    thumb: "/assets/sentiment-space.png",
  },
  {
    title: "Pakistan Agriculture Advisor",
    summary:
      "Crop recommendations across 22 crops, with SHAP explaining every call. Real Faisalabad climate data included.",
    metric: "99.32% accuracy · SHAP",
    status: "Deployed",
    link: "https://github.com/T-ajwer/pakistan-agriculture-advisor",
    thumb: "/assets/agri-app.png",
  },
  {
    title: "XLM-R fine-tune",
    summary:
      "Fine-tuning XLM-RoBERTa on a 134K Roman Urdu corpus. The overfitting and negation findings are part of the work.",
    metric: "76.7% val acc (epoch 3)",
    status: "In progress",
    thumb: "/assets/xlmr-loss-curves.png",
  },
  {
    title: "Skin Disease Classifier",
    summary:
      "Eight classes of skin disease. The generalization gap went from 33% to 1%, and I can tell you exactly how.",
    metric: "92% accuracy · 8 classes",
    status: "Complete",
  },
  {
    title: "Truck Art Classifier",
    summary:
      "Teaching a network to see the art I grew up around: an experimental study in class imbalance. Calligraphy scored 100% on 2 samples. That's statistically meaningless, and I said so.",
    metric: "94% train / 61% val: the 33% gap",
    status: "Complete",
    link: "https://github.com/T-ajwer/Truck_art_classifier-",
    thumb: "/assets/truckart-confusion.png",
    featured: true,
  },
  {
    title: "Spam Detector",
    summary: "Naive Bayes and TF-IDF. The classics still show up for work.",
    metric: "98.83% accuracy",
    status: "Complete",
  },
];

export interface StoryBeat {
  number: string;
  title: string;
  body: string;
  chip?: string;
  /** Nastaliq typographic art rendered beside the Latin title (beat 01 only) */
  nastaliq?: string;
  /** small Latin gloss under the Nastaliq render */
  nastaliqGloss?: string;
  image: { src: string; alt: string; caption: string };
}

export const storySection = {
  heading: "Taj reads between the fields",
  accentWord: "fields",
  intro: "Three habits, one thread: look closely, listen closely, then check the math.",
};

export const storyBeats: StoryBeat[] = [
  {
    number: "01",
    title: "See the field",
    body:
      "KISSAN is an offline-first XR framework with spatial memory, built for smallholder farmers. Point it at the field and computer vision answers in traffic-light colors. Clear enough to act on, with or without signal.",
    chip: "Under review: IEEE ISMAR 2026, notification Jul 17",
    nastaliq: "کسان",
    nastaliqGloss: "KISSAN, “farmer”",
    image: {
      src: "/assets/kissan-fig2.png",
      alt: "Figure from the KISSAN paper: computer-vision traffic-light crop signaling",
      caption: "fig. 2: traffic-light signaling, straight from the paper",
    },
  },
  {
    number: "02",
    title: "Hear the language",
    body:
      "Roman Urdu is how millions type, so I started with 150 sentences labeled by hand and taught XLM-RoBERTa to reach 82%. Now I'm fine-tuning on a 134K corpus. The model still fumbles negation (“nhi”), and that failure is diagnosed and written down, not swept away.",
    image: {
      src: "/assets/sentiment-space.png",
      alt: "The live Space reading the neutral sentence “aj khet mein jana hai” as Negative at 35.8% confidence",
      caption: "documented failure mode: a neutral sentence read negative, 35.8% confidence",
    },
  },
  {
    number: "03",
    title: "Trust the numbers",
    body:
      "The Agriculture Advisor recommends crops at 99.32% accuracy, and SHAP shows the why behind every call. Feed it real Faisalabad climate data and coffee viability moves from 10% to 39%. Numbers you can interrogate.",
    image: {
      src: "/assets/agri-shap.png",
      alt: "SHAP bar chart answering: why did the model recommend coffee?",
      caption: "shap: why the model said coffee",
    },
  },
];

export const hero = {
  heading: "AI you won't dread deploying.",
  // The single butter-colored word in the headline (one accent word per headline)
  accentWord: "dread",
  subline:
    "I'm Taj. I build measured, honest AI systems that learn whatever field they're dropped into. Crops this season, something new the next. Shown in public, every day.",
  primaryCta: { label: "See the work", href: "#work" },
  secondaryCta: { label: "Read the label story", href: "#case" },
};

export const workSection = {
  heading: "Built for how research actually goes.",
  accentWord: "actually",
  intro: "Seven projects, real metrics, failures included.",
};

export interface NowRow {
  label: string;
  on: boolean;
  note?: string;
  /** the Coffee toggle renders noticeably larger: the joke and the callback */
  big?: boolean;
}

export const nowSection = {
  heading: "Currently on the desk.",
  accentWord: "desk",
  intro: "An honest status board. The toggles don't lie.",
};

export const nowRows: NowRow[] = [
  { label: "KISSAN review", on: true, note: "until Jul 17" },
  { label: "XLM-R 134K fine-tune", on: true },
  { label: "Coffee", on: true, note: "39% viable in Faisalabad. The model said so.", big: true },
  { label: "Sleep", on: false },
];

export const about = {
  /* staggered poster lines, McLaren-card style: left, right, left, right */
  poster: ["At the", "heart", "of the", "field"],
  card: {
    club: "Sunlit Log · Field Club",
    memberLabel: "Member",
    member: "Tajwer Fatima",
    numberLabel: "Member #",
    number: "001",
    signatureLabel: "Signature",
    signature: "Tajwer",
  },
  annotations: [
    "National-level boxer",
    "Agricultural family · Faisalabad",
    "A new field every project",
    "Public log · every day",
  ],
  line: "I grew up in an agricultural family in Faisalabad, and that's the whole reason KISSAN exists.",
  photo: { src: "/assets/taj-photo.jpg", alt: "Tajwer Fatima" },
};

export const footer = {
  heading: "Show up daily. Measure honestly.",
  cta: { label: "Write to Taj", href: "mailto:tajwerfatima8@gmail.com" },
};

/**
 * Case study, per §4.5. Verified narrative; do not alter the facts.
 */
export const caseStudy = {
  id: "case",
  kicker: "Case study · day 22",
  heading: "The label was wrong, not the model.",
  paragraphs: [
    "I grew the Roman Urdu dataset from 30 to 50 sentences, retrained, and accuracy didn't move a decimal. So I stopped adding data and started reading it, hunting for the sentence the model got wrong on every single run. There was exactly one: “mein parhy lagi hn”, labeled positive, actually ambiguous at best.",
    "I fixed that single data point, rewrote it as the unambiguous “mujhy parhna acha lagta ha”, retrained, and touched nothing else. Accuracy jumped from 67.66% to 83.33%. One sentence, +15.67 percentage points.",
    "That day rewired how I debug. When a model underperforms now, the data gets interrogated before the architecture does.",
  ],
  chart: {
    before: 67.66,
    after: 83.33,
    beforeLabel: "50 sentences, one bad label",
    afterLabel: "same 50, one label fixed",
  },
  screenshot: {
    src: "/assets/case-colab-cell.png",
    alt: "Colab output: predictions table with the corrected sentence in row 9, and a classification report showing 0.83 accuracy",
    caption: "The receipts: row 9 is the fixed sentence; the report reads 0.83.",
  },
  lessonLine: "The model was never wrong. The label was.",
  closing: "More data didn't fix it. Cleaner data did.",
};

export const links = {
  github: "https://github.com/T-ajwer",
  huggingface: "https://huggingface.co/Tajwer",
  // URL provided directly by Taj (chat, Jul 6 2026), not fabricated
  linkedin: "https://www.linkedin.com/in/tajwer-fatima-71822130b",
  email: "mailto:tajwerfatima8@gmail.com",
};

export const nav = {
  name: "Tajwer Fatima",
  links: [
    { label: "Work", href: "#work" },
    { label: "Now", href: "#now" },
    { label: "About", href: "#about" },
  ],
};
