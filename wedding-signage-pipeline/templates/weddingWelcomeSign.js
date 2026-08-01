// Hardcoded template: wedding welcome sign, 18x24in portrait.
// Assumption (unconfirmed with shop owner): decorative double-line border inset
// from the edges, "Welcome to our Wedding" header, couple's names large and
// centered, wedding date below. Adjust the layout constants below if the real
// product differs.

const FONT_STACKS = {
  "elegant-serif": "'Playfair Display', Georgia, 'Times New Roman', serif",
  "classic-serif": "Georgia, 'Times New Roman', serif",
  script: "'Brush Script MT', 'Segoe Script', 'Lucida Handwriting', cursive",
};

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// dpi controls the SVG's absolute pixel size (18in x 24in @ dpi).
export function generateWeddingWelcomeSVG({
  coupleNames,
  weddingDate,
  colors = {},
  font = "elegant-serif",
  dpi = 300,
}) {
  const { background = "#FDF8F3", text = "#3A3A3A", accent = "#B08968" } = colors;
  const fontFamily = FONT_STACKS[font] || FONT_STACKS["elegant-serif"];

  const width = 18 * dpi;
  const height = 24 * dpi;

  const outerBorderInset = 0.6 * dpi;
  const innerBorderInset = 0.75 * dpi;
  const borderStroke = Math.max(2, 0.035 * dpi);

  const headerY = height * 0.22;
  const namesY = height * 0.5;
  const dateY = height * 0.58;

  const cornerSize = 0.35 * dpi;
  const corners = [
    [outerBorderInset, outerBorderInset],
    [width - outerBorderInset, outerBorderInset],
    [outerBorderInset, height - outerBorderInset],
    [width - outerBorderInset, height - outerBorderInset],
  ];

  const cornerMarks = corners
    .map(
      ([cx, cy]) => `
    <path d="M ${cx - cornerSize} ${cy} Q ${cx} ${cy - cornerSize} ${cx + cornerSize} ${cy} Q ${cx} ${cy + cornerSize} ${cx - cornerSize} ${cy} Z"
      fill="none" stroke="${accent}" stroke-width="${borderStroke * 0.6}" opacity="0.55" />`
    )
    .join("");

  const safeNames = escapeXml(coupleNames || "The Happy Couple");
  const safeDate = escapeXml(weddingDate || "");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="${width}" height="${height}" fill="${background}" />

  <rect x="${outerBorderInset}" y="${outerBorderInset}"
        width="${width - 2 * outerBorderInset}" height="${height - 2 * outerBorderInset}"
        fill="none" stroke="${accent}" stroke-width="${borderStroke}" />
  <rect x="${innerBorderInset}" y="${innerBorderInset}"
        width="${width - 2 * innerBorderInset}" height="${height - 2 * innerBorderInset}"
        fill="none" stroke="${accent}" stroke-width="${borderStroke * 0.4}" />
  ${cornerMarks}

  <text x="${width / 2}" y="${headerY}" text-anchor="middle"
        font-family="${fontFamily}" font-size="${0.42 * dpi}" letter-spacing="${0.02 * dpi}"
        fill="${text}">WELCOME TO OUR WEDDING</text>

  <text x="${width / 2}" y="${namesY}" text-anchor="middle"
        font-family="${fontFamily}" font-size="${1.3 * dpi}" font-weight="600"
        fill="${text}">${safeNames}</text>

  <line x1="${width / 2 - 1 * dpi}" y1="${namesY + 0.3 * dpi}" x2="${width / 2 + 1 * dpi}" y2="${namesY + 0.3 * dpi}"
        stroke="${accent}" stroke-width="${borderStroke * 0.5}" />

  <text x="${width / 2}" y="${dateY}" text-anchor="middle"
        font-family="${fontFamily}" font-size="${0.5 * dpi}"
        fill="${text}">${safeDate}</text>
</svg>`;
}

export const AVAILABLE_FONTS = Object.keys(FONT_STACKS);
