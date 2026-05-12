import fs from "fs";
import path from "path";

type CaseData = {
  symptoms: string;
  summary: string;
  riskFlags: string[];
};

export function storeCase(data: CaseData) {
  const dataDir = path.join(process.cwd(), "src/data");

  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const filePath = path.join(dataDir, "cases.csv");

  const exists = fs.existsSync(filePath);

  if (!exists) {
    fs.writeFileSync(
      filePath,
      "timestamp,symptoms,summary,riskFlags\n"
    );
  }

  const row = [
    new Date().toISOString(),
    JSON.stringify(data.symptoms),
    JSON.stringify(data.summary),
    JSON.stringify(data.riskFlags),
  ].join(",");

  fs.appendFileSync(filePath, row + "\n");
}