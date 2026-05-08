import fs from "fs/promises";
import path from "path";

const inputPath = path.join(process.cwd(), "data", "pogoji-links.json");
const outputPath = path.join(process.cwd(), "data", "knowledge-base.json");

try {
  const raw = await fs.readFile(inputPath, "utf8");
  const links = JSON.parse(raw);

  const knowledge = {
    created_at: new Date().toISOString(),
    note: "Placeholder baza. Naslednji korak: PDF ingestion + embeddings.",
    total_sources: links.total_unique_sources || links.sources?.length || 0,
    sources: links.sources || []
  };

  await fs.writeFile(outputPath, JSON.stringify(knowledge, null, 2), "utf8");
  console.log("Created", outputPath);
} catch (error) {
  console.error("Build knowledge failed:", error);
  process.exit(1);
}
