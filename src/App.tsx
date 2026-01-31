import { CampaignDashboard } from "./components/CampaignDashboard";
import type { Campaign } from "./types";

const mockCampaigns: Campaign[] = [
  { id: "1", name: "Summer Sale 2024", budget: 15000, status: "active" },
  { id: "2", name: "Brand Awareness Q3", budget: 8500, status: "active" },
  { id: "3", name: "Product Launch", budget: 25000, status: "paused" },
  { id: "4", name: "Holiday Campaign", budget: 12000, status: "completed" },
  { id: "5", name: "Retargeting Phase 2", budget: 5000, status: "active" },
];

function App() {
  return <CampaignDashboard campaigns={mockCampaigns} />;
}

export default App;
