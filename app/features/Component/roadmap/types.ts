export type RoadmapStatus =
  | "completed"
  | "progress"
  | "planned";

export interface RoadmapFeature {
  title: string;
  description: string;
}

export interface RoadmapQuarter {
  id: string;
  year: number;
  quarter: string;

  title: string;
  subtitle: string;

  status: RoadmapStatus;

  progress: number;

  features: RoadmapFeature[];
}