import { generateWeddingWelcomeSVG } from "../templates/weddingWelcomeSign.js";

// Single entry point for design generation. Only one template exists for now;
// this thin wrapper is where future templates would get dispatched by name.
export function generateDesignSVG(designInput) {
  return generateWeddingWelcomeSVG(designInput);
}
