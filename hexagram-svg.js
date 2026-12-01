/**
 * Archival 64-Hexagram SVG Generator
 * Renders crisp 6-line King Wen hexagrams in 'paper' or 'obsidian' archival palettes.
 * Hosted embed generator: https://yijingning.com/tools/hexagram-svg-widget
 */

// 6-bit binary strings ordered bottom-to-top (line 1 .. line 6), '1' = Yang, '0' = Yin
export const HEXAGRAM_BITS = [
  "111111","000000","100010","010001","111010","010111","010000","000010",
  "111011","110111","111000","000111","101111","111101","001000","000100",
  "100110","011001","110000","000011","100101","101001","000001","100000",
  "100111","111001","100001","011110","010010","101101","001110","011100",
  "001111","111100","000101","101000","101011","110101","001010","010100",
  "110001","100011","111110","011111","000110","011000","010110","011010",
  "101110","011101","100100","001001","001011","110100","101100","001101",
  "011011","110110","010011","110010","110011","001100","101010","010101"
];

export function renderHexagramSvg(hexNum, options = {}) {
  const n = Math.max(1, Math.min(64, Number(hexNum) || 1));
  const bits = HEXAGRAM_BITS[n - 1];
  const theme = options.theme === "paper" ? "paper" : "obsidian";
  const moving = Number(options.moving) || 0; // 1..6 (bottom-to-top) or 0 for none
  const width = Number(options.width) || 116;
  const height = Math.round((width * 102) / 116);

  const strokeColor = theme === "paper" ? "#2D2418" : "#E8C987";
  const movingColor = theme === "paper" ? "#9C3D28" : "#FFF2C6";
  const bgRect = options.background
    ? `<rect width="116" height="102" rx="4" fill="${theme === "paper" ? "#F7F1E3" : "#0D0C0A"}"/>`
    : "";

  let lines = "";
  for (let i = 0; i < 6; i++) {
    const pos = i + 1;
    const y = 84 - i * 14;
    const isYang = bits[i] === "1";
    const fill = pos === moving ? movingColor : strokeColor;
    if (isYang) {
      lines += `<rect x="14" y="${y}" width="88" height="7" rx="1.5" fill="${fill}"/>`;
    } else {
      lines += `<rect x="14" y="${y}" width="38" height="7" rx="1.5" fill="${fill}"/>`;
      lines += `<rect x="64" y="${y}" width="38" height="7" rx="1.5" fill="${fill}"/>`;
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 116 102" width="${width}" height="${height}" role="img" aria-label="I Ching Hexagram #${n}">${bgRect}${lines}</svg>`;
}
