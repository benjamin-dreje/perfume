import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const publicDir = path.resolve("frontend", "public");
const files = await fs.readdir(publicDir);

const imageFiles = files.filter((file) => /\.(jpe?g|png)$/i.test(file));

for (const file of imageFiles) {
  const inputPath = path.join(publicDir, file);
  const baseName = file.replace(/\.(jpe?g|png)$/i, "");
  const outputPath = path.join(publicDir, `${baseName}.webp`);

  await sharp(inputPath).webp({ quality: 80 }).toFile(outputPath);

  console.log(`Converted: ${file} -> ${baseName}.webp`);
}
