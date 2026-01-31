export interface Campaign {
  id: string;
  name: string;
  budget: number;
  status: "active" | "paused" | "completed";
}
