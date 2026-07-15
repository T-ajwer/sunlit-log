import Ground, { type GroundData } from "./Ground";
import { FarmVisual, LanguageVisual, RingVisual } from "./visuals";

/*
  The three Grounds (CLAUDE.md §SITE STRUCTURE / §CONTENT). Every number and
  claim here is verbatim from the brief: crop advisor 99.32%, coffee 10% -> 39%,
  the +15.67% one-label jump (67.66 -> 83.33), the "nhi" reverser finding, and the
  2025 national-level bronze. No metrics are invented.
*/

const farm: GroundData = {
  id: "farm",
  index: "01",
  kicker: "Ground I",
  title: "The Farm",
  signature: { value: "99.32%", label: "Random Forest crop advisor" },
  statement: "Coffee viability moved from 10 to 39 percent on real Faisalabad climate data.",
  accentWord: "39 percent",
  detail:
    "KISSAN answers crop health as a traffic light, clear enough to act on with or without signal. SHAP put Humidity and Nitrogen on top, the same drivers as Brazil's coffee belt.",
  accent: "var(--color-emerald)",
};

const language: GroundData = {
  id: "language",
  index: "02",
  kicker: "Ground II",
  title: "The Language",
  signature: { value: "+15.67%", label: "from one corrected label" },
  statement: "The model was never wrong. The label was.",
  accentWord: "label",
  detail:
    "I hunted the one sentence the model missed on every run, rewrote it, retrained, and accuracy jumped from 67.66 to 83.33 percent. And in Roman Urdu, nhi turned out to be a reverser, not a negative signal.",
  accent: "var(--color-cobalt)",
  link: {
    label: "Open the live sentiment demo",
    href: "https://huggingface.co/spaces/Tajwer/roman_urdu_sentiment",
  },
  // Taj's kissan-world invitation (her copy, "WOLRD" typo normalized). Typed
  // like a terminal as the scene scrubs in; clicking/tapping it feeds the same
  // keydown sequence the easter egg listens for, so phones can enter too.
  overture: 'HOLA! MI AMORES! TYPE "KISSAN" TO ENTER KISSAN WORLD!!!',
  overtureAction: () => {
    for (const key of "kissan") {
      window.dispatchEvent(new KeyboardEvent("keydown", { key }));
    }
  },
};

const ring: GroundData = {
  id: "ring",
  index: "03",
  kicker: "Ground III",
  title: "The Ring",
  signature: { value: "2025", label: "Bronze, national level" },
  statement: "I annotate my own ground truth.",
  accentWord: "ground truth",
  detail:
    "National-level boxer. The discipline that scores a fight is the discipline that labels a dataset, and pose and motion models are the ground I want next.",
  accent: "var(--color-crimson)",
};

export default function Grounds() {
  return (
    <>
      <Ground data={farm} visual={<FarmVisual />} />
      <Ground data={language} visual={<LanguageVisual />} />
      <Ground data={ring} visual={<RingVisual />} />
    </>
  );
}
