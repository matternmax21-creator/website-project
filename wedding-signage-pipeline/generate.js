import "dotenv/config";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { writeFile } from "node:fs/promises";
import path from "node:path";

import { generateDesignSVG } from "./src/svgGenerator.js";
import { svgToPng } from "./src/svgToPng.js";
import { generateListingCopy } from "./src/listingGenerator.js";
import {
  listShops,
  listBlueprints,
  listPrintProviders,
  listVariants,
  uploadImage,
  createDraftProduct,
} from "./src/printify.js";
import { AVAILABLE_FONTS } from "./templates/weddingWelcomeSign.js";

const OUTPUT_DIR = new URL("./output/", import.meta.url).pathname;

async function ask(rl, question, fallback) {
  const suffix = fallback ? ` (${fallback})` : "";
  const answer = (await rl.question(`${question}${suffix}: `)).trim();
  return answer || fallback;
}

async function runPipeline() {
  const rl = createInterface({ input: stdin, output: stdout });

  console.log("Wedding Welcome Sign — single-item pipeline\n");

  const coupleNames = await ask(rl, "Couple's names / wording (e.g. 'Alex & Jordan')");
  const weddingDate = await ask(rl, "Wedding date (e.g. 'June 14, 2026')");
  const background = await ask(rl, "Background color (hex)", "#FDF8F3");
  const text = await ask(rl, "Text color (hex)", "#3A3A3A");
  const accent = await ask(rl, "Accent color (hex)", "#B08968");
  const font = await ask(rl, `Font (${AVAILABLE_FONTS.join(" / ")})`, AVAILABLE_FONTS[0]);
  const style = await ask(rl, "Style descriptor for listing copy (e.g. 'rustic minimalist')", "elegant minimalist");

  rl.close();

  const colorPalette = { background, text, accent };

  console.log("\n1/4 Generating SVG design...");
  const svg = generateDesignSVG({ coupleNames, weddingDate, colors: colorPalette, font });
  const slug = coupleNames.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "design";
  const svgPath = path.join(OUTPUT_DIR, `${slug}.svg`);
  const pngPath = path.join(OUTPUT_DIR, `${slug}.png`);
  await writeFile(svgPath, svg, "utf8");
  console.log(`   Saved ${svgPath}`);

  console.log("2/4 Converting to PNG...");
  await svgToPng(svg, pngPath);
  console.log(`   Saved ${pngPath}`);

  console.log("3/4 Generating Etsy listing copy via Anthropic...");
  const listing = await generateListingCopy({
    productType: "wedding welcome sign (18x24in print)",
    colorPalette,
    style,
    occasion: "wedding",
    coupleNames,
    weddingDate,
  });
  console.log(`   Title: ${listing.title}`);
  console.log(`   Tags: ${listing.tags.join(", ")}`);

  console.log("4/4 Pushing to Printify as a draft product...");
  const requiredEnv = ["PRINTIFY_SHOP_ID", "PRINTIFY_BLUEPRINT_ID", "PRINTIFY_PRINT_PROVIDER_ID", "PRINTIFY_VARIANT_IDS"];
  const missing = requiredEnv.filter((key) => !process.env[key]);
  if (missing.length) {
    console.log(`   Skipped: missing ${missing.join(", ")} in .env.`);
    console.log("   Run `node generate.js shops` / `blueprints` / `variants` to look these up, then re-run.");
    printSummary({ svgPath, pngPath, listing, product: null });
    return;
  }

  const { readFile } = await import("node:fs/promises");
  const pngBuffer = await readFile(pngPath);
  const imageId = await uploadImage(`${slug}.png`, pngBuffer.toString("base64"));
  console.log(`   Uploaded image, id=${imageId}`);

  const variantIds = process.env.PRINTIFY_VARIANT_IDS.split(",").map((s) => s.trim()).filter(Boolean);
  const product = await createDraftProduct({
    shopId: process.env.PRINTIFY_SHOP_ID,
    blueprintId: process.env.PRINTIFY_BLUEPRINT_ID,
    printProviderId: process.env.PRINTIFY_PRINT_PROVIDER_ID,
    variantIds,
    priceCents: process.env.PRINTIFY_PRICE_CENTS || 2500,
    imageId,
    title: listing.title,
    description: listing.description,
    tags: listing.tags,
  });
  console.log(`   Created draft product, id=${product.id}`);

  printSummary({ svgPath, pngPath, listing, product });
}

function printSummary({ svgPath, pngPath, listing, product }) {
  console.log("\n--- Summary ---");
  console.log(`SVG:   ${svgPath}`);
  console.log(`PNG:   ${pngPath}`);
  console.log(`Title: ${listing.title}`);
  console.log(`Tags:  ${listing.tags.join(", ")}`);
  if (product) {
    console.log(`Printify product ID: ${product.id} (draft, not published)`);
    console.log("Review it at https://printify.com/app/products — search by the title above.");
  } else {
    console.log("Printify: not pushed (see missing env vars above).");
  }
}

async function printJsonList(label, fn) {
  console.log(`Fetching ${label}...`);
  const data = await fn();
  console.log(JSON.stringify(data, null, 2));
}

async function main() {
  const [, , command, ...args] = process.argv;

  switch (command) {
    case "run":
      await runPipeline();
      break;
    case "shops":
      await printJsonList("shops", listShops);
      break;
    case "blueprints":
      await printJsonList("blueprints", listBlueprints);
      break;
    case "print-providers": {
      const [blueprintId] = args;
      if (!blueprintId) throw new Error("Usage: node generate.js print-providers <blueprintId>");
      await printJsonList("print providers", () => listPrintProviders(blueprintId));
      break;
    }
    case "variants": {
      const [blueprintId, printProviderId] = args;
      if (!blueprintId || !printProviderId) {
        throw new Error("Usage: node generate.js variants <blueprintId> <printProviderId>");
      }
      await printJsonList("variants", () => listVariants(blueprintId, printProviderId));
      break;
    }
    default:
      console.log(
        "Usage:\n" +
          "  node generate.js run                                   Run the full pipeline\n" +
          "  node generate.js shops                                 List your Printify shops\n" +
          "  node generate.js blueprints                             List Printify catalog blueprints\n" +
          "  node generate.js print-providers <blueprintId>          List print providers for a blueprint\n" +
          "  node generate.js variants <blueprintId> <printProviderId>  List variants for a blueprint+provider"
      );
  }
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
