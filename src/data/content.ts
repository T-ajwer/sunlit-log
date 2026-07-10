/**
 * Site facts and copy, sourced only from CLAUDE.md §CONTENT.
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
  /** thumbnail (WebP) from the asset manifest, where available */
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
    thumb: "/assets/kissan-fig1.webp",
    featured: true,
  },
  {
    title: "Roman Urdu Sentiment Analyzer",
    summary:
      "Sentiment for the language millions actually type in. The first 150 sentences were labeled by hand.",
    metric: "82% accuracy",
    status: "Deployed",
    link: "https://huggingface.co/spaces/Tajwer/roman_urdu_sentiment",
    thumb: "/assets/sentiment-space.webp",
  },
  {
    title: "Pakistan Agriculture Advisor",
    summary:
      "Crop recommendations across 22 crops, with SHAP explaining every call. Real Faisalabad climate data included.",
    metric: "99.32% accuracy · SHAP",
    status: "Deployed",
    link: "https://github.com/T-ajwer/pakistan-agriculture-advisor",
    thumb: "/assets/agri-app.webp",
  },
  {
    title: "XLM-R fine-tune",
    summary:
      "Fine-tuning XLM-RoBERTa on a 134K Roman Urdu corpus. The overfitting and negation findings are part of the work.",
    metric: "76.7% val acc (epoch 3)",
    status: "In progress",
    thumb: "/assets/xlmr-loss-curves.webp",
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
    thumb: "/assets/truckart-confusion.webp",
    featured: true,
  },
  {
    title: "Spam Detector",
    summary: "Naive Bayes and TF-IDF. The classics still show up for work.",
    metric: "98.83% accuracy",
    status: "Complete",
  },
];

export const workSection = {
  heading: "Built for how research actually goes.",
  accentWord: "actually",
  intro: "Seven projects, real metrics, failures included.",
};

export const links = {
  github: "https://github.com/T-ajwer",
  huggingface: "https://huggingface.co/Tajwer",
  // URL provided directly by Taj, not fabricated
  linkedin: "https://www.linkedin.com/in/tajwer-fatima-71822130b",
  email: "mailto:tajwerfatima8@gmail.com",
};
