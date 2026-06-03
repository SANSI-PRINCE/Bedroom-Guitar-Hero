// main.js
// 当前 index.html 是直接双击可运行的 bundled 版本。
// 如果你之后用 Live Server / Vite / PWA，可以把 index.html 中的 JS 拆回这里。
import { BASIC_DEGREES } from "./core/theory.js";
import { GUITAR_STRINGS } from "./core/fretboard.js";
import { startDegreeLaunch } from "./exercises/degreeLaunch.js";

console.log("Guitar Musical Engine modular source loaded", BASIC_DEGREES, GUITAR_STRINGS);
startDegreeLaunch();
