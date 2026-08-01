import sharp from "sharp";

// svgString must already have absolute pixel width/height set (see templates/).
export async function svgToPng(svgString, outPath) {
  await sharp(Buffer.from(svgString)).png().toFile(outPath);
  return outPath;
}
