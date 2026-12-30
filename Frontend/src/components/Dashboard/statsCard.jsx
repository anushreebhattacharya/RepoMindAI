import StatsCard from "./components/Dashboard/statsCard";
import { FolderGit2 } from "lucide-react";

<StatsCard
  title="Total Repositories"
  value={repositories.length}
  icon={FolderGit2}
  description="Uploaded repositories"
/>