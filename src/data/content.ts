/**
 * ALL site facts and copy live here — sourced only from CLAUDE.md §5.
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
}

export const projects: Project[] = [
  {
    title: "KISSAN",
    summary:
      "Offline-first XR framework with spatial memory, built for smallholder farmers — crop health, answered as a traffic light.",
    metric: "5-page IEEE paper",
    status: "Under review",
    statusDetail: "ISMAR 2026 XRMemory Workshop · notification Jul 17",
  },
  {
    title: "Roman Urdu Sentiment Analyzer",
    summary:
      "Sentiment for the language millions actually type in. The first 150 sentences were labeled by hand.",
    metric: "82% accuracy",
    status: "Deployed",
    link: "https://huggingface.co/spaces/Tajwer/roman_urdu_sentiment",
  },
  {
    title: "Pakistan Agriculture Advisor",
    summary:
      "Crop recommendations across 22 crops, with SHAP explaining every call — real Faisalabad climate data included.",
    metric: "99.32% accuracy · SHAP",
    status: "Deployed",
    link: "https://github.com/T-ajwer/pakistan-agriculture-advisor",
  },
  {
    title: "XLM-R fine-tune",
    summary:
      "Fine-tuning XLM-RoBERTa on a 134K Roman Urdu corpus. The overfitting and negation findings are part of the work.",
    metric: "76.7% val acc (epoch 3)",
    status: "In progress",
  },
  {
    title: "Skin Disease Classifier",
    summary:
      "Eight classes of skin disease. The generalization gap went from 33% to 1%, and I can tell you exactly how.",
    metric: "92% accuracy · 8 classes",
    status: "Complete",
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
  wash: "mint" | "peach" | "duo";
}

export const storySection = {
  heading: "Taj reads between the fields",
  intro: "Three habits, one thread: look closely, listen closely, then check the math.",
};

export const storyBeats: StoryBeat[] = [
  {
    number: "01",
    title: "See the field",
    body:
      "KISSAN is an offline-first XR framework with spatial memory, built for smallholder farmers. Point it at the field and computer vision answers in traffic-light colors — clear enough to act on, with or without signal.",
    chip: "Under review — IEEE ISMAR 2026, notification Jul 17",
    wash: "mint",
  },
  {
    number: "02",
    title: "Hear the language",
    body:
      "Roman Urdu is how millions type, so I started with 150 sentences labeled by hand and taught XLM-RoBERTa to reach 82%. Now I'm fine-tuning on a 134K corpus. The model still fumbles negation — “nhi” — and that failure is diagnosed and written down, not swept away.",
    wash: "peach",
  },
  {
    number: "03",
    title: "Trust the numbers",
    body:
      "The Agriculture Advisor recommends crops at 99.32% accuracy, and SHAP shows the why behind every call. Feed it real Faisalabad climate data and coffee viability moves from 10% to 39% — numbers you can interrogate.",
    wash: "duo",
  },
];

export const hero = {
  heading: "AI you won't dread deploying.",
  // The single iris-colored word in the heading (§2.2: one accent word per heading)
  accentWord: "dread",
  subline:
    "I'm Taj — I build measured, honest AI systems for agriculture and low-resource languages, and I show my work in public. Every day.",
  primaryCta: { label: "See the work", href: "#work" },
  secondaryCta: { label: "Read the paper story", href: "#story" },
};

export const workSection = {
  heading: "Built for how research actually goes.",
  intro: "Six projects, real metrics, failures included.",
};

export interface NowRow {
  label: string;
  on: boolean;
  note?: string;
}

export const nowSection = {
  heading: "Currently on the desk.",
  intro: "An honest status board. The toggles don't lie.",
};

export const nowRows: NowRow[] = [
  { label: "KISSAN review", on: true, note: "until Jul 17" },
  { label: "XLM-R 134K fine-tune", on: true },
  { label: "Blender arc", on: true, note: "from Jul 6" },
  { label: "Sleep schedule", on: false },
];

export const about = {
  heading: "Designer, engineer, boxer.",
  body: [
    "I'm an AI engineering student at the University of Agriculture Faisalabad, a graphic designer, and a national-level boxer. I grew up in an agricultural family in Faisalabad — that's the whole reason KISSAN exists.",
    "The target is EDISS 2028, with a public log entry every day between here and there. Along the way I've learned my favorite lesson the hard way: one corrected label once bought me +15.67% accuracy. The model was never wrong; the label was.",
  ],
  photoAlt: "Portrait of Tajwer Fatima", // placeholder slot until Taj provides a photo
};

export const footer = {
  kicker: "Ready for a better résumé?",
  heading: "Show up daily. Measure honestly.",
};

export const links = {
  github: "https://github.com/T-ajwer",
  huggingface: "https://huggingface.co/Tajwer",
  // NEEDS-TAJ: exact LinkedIn URL before shipping the footer
  linkedin: "",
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
