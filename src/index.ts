import fs from "node:fs/promises";
import path from "node:path";
import mammoth from "mammoth";
import { extractKeyValuePairs, mergeExtractedData } from "./extractor";

async function extractFromDocx(filePath: string) {
  const resolvedPath = path.resolve(filePath);

  await fs.access(resolvedPath);

  const rawResult = await mammoth.extractRawText({ path: resolvedPath });
  const textData = extractKeyValuePairs(rawResult.value);

  const htmlResult = await mammoth.convertToHtml({ path: resolvedPath });
  const htmlWithoutTags = htmlResult.value.replace(/<[^>]*>/g, "\n");
  const htmlData = extractKeyValuePairs(htmlWithoutTags);

  return mergeExtractedData(textData, htmlData);
}

async function writeOutput(outputPath: string, data: Record<string, unknown>) {
  const resolvedOutputPath = path.resolve(outputPath);
  const outputDirectory = path.dirname(resolvedOutputPath);

  await fs.mkdir(outputDirectory, { recursive: true });
  await fs.writeFile(resolvedOutputPath, JSON.stringify(data, null, 2), "utf8");
}

async function main() {
  const [, , inputArg, outputArg = "output/extracted.json"] = process.argv;

  if (!inputArg) {
    console.error("Usage: npm run extract -- <input.docx> [output.json]");
    process.exit(1);
  }

  if (!inputArg.toLowerCase().endsWith(".docx")) {
    console.error("Error: input must be a .docx file.");
    process.exit(1);
  }

  try {
    const extracted = await extractFromDocx(inputArg);
    await writeOutput(outputArg, {
      source: path.resolve(inputArg),
      extracted,
      extractedCount: Object.keys(extracted).length,
      createdAt: new Date().toISOString()
    });

    console.log(`Extraction complete. Saved to ${path.resolve(outputArg)}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Extraction failed: ${message}`);
    process.exit(1);
  }
}

void main();
