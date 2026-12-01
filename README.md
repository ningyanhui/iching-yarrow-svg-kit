# iching-yarrow-svg-kit

Zero-dependency JavaScript utilities for **classical I Ching (Zhouyi) study**:
1. **49-Stalk Yarrow (*Da Yan*) vs Three-Coin Probability Simulator** (`yarrow.js`)
2. **Archival 64-Hexagram SVG Generator** (`hexagram-svg.js`)

Live hosted versions with full trilingual commentary & 64-hexagram encyclopedia:
- Interactive Yarrow Simulator: https://yijingning.com/tools/yarrow-simulator
- Free SVG Embed Widget: https://yijingning.com/tools/hexagram-svg-widget
- Probability Math Guide: https://yijingning.com/guides/yarrow-stalk-probability

---

## Why 49 Yarrow Stalks ≠ Three Coins

| Line Value | Symbol | Meaning | 49-Stalk Yarrow | Three Coins |
| :---: | :---: | :--- | :---: | :---: |
| **6** | `⚋` (moving) | Old Yin (*Lao Yin*) | **1/16 (6.25%)** | 2/16 (12.50%) |
| **7** | `⚊` | Young Yang (*Shao Yang*) | **5/16 (31.25%)** | 6/16 (37.50%) |
| **8** | `⚋` | Young Yin (*Shao Yin*) | **7/16 (43.75%)** | 6/16 (37.50%) |
| **9** | `⚊` (moving) | Old Yang (*Lao Yang*) | **3/16 (18.75%)** | 2/16 (12.50%) |

The traditional 49-stalk *Da Yan* algorithm produces an asymmetric `1 : 5 : 7 : 3` distribution, whereas three coins produce a symmetric `1 : 3 : 3 : 1` binomial distribution.

---

## Quick Start (Node or Browser ES Modules)

```js
import { simulateDistribution } from "./yarrow.js";
import { renderHexagramSvg } from "./hexagram-svg.js";

// Compare 10,000 trials
console.log(simulateDistribution(10000, "yarrow"));
console.log(simulateDistribution(10000, "coins"));

// Render Hexagram #28 (Da Guo) with moving line 4 in archival paper theme
const svg = renderHexagramSvg(28, { theme: "paper", moving: 4, background: true });
```

## Public SVG Image Endpoint

You can also embed any of the 64 hexagrams directly in Markdown, Notion, or blogs without installing anything:

```markdown
![Hexagram 28](https://yijingning.com/api/svg/hexagram/28.svg?theme=paper&moving=4)
```

## License

MIT — built for classical philosophy, mathematics, and cultural study.
