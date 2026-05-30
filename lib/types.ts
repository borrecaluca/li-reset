export type MetricName = "energy" | "stress" | "focus";

export type CheckIn = {
  energy: number;
  stress: number;
  focus: number;
};

export type Protocol = {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  steps: string[];
  finalQuestion: string;
  guidePhrase: string;
  intent: string;
};

export type QuickAction = {
  label: string;
  protocolId: string;
  cue: string;
};
