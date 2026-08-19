// One-off patch: insert the jarvis entry into the installed skin-center's
// generated SKIN_CENTER_ENTRIES catalog so the skin shows in the GUI list.
// Idempotent. Usage: node patch-skin-center.mjs <path-to-skin-center-client.js>
import { readFileSync, writeFileSync } from "node:fs";

const target = process.argv[2];
if (!target) {
  console.error("usage: node patch-skin-center.mjs <client.js path>");
  process.exit(2);
}

const entry = `			{
				"id": "jarvis",
				"name": "Jarvis 蓝色科技风",
				"nameEn": "Jarvis Blue",
				"author": "YC 定制（Iron Man HUD 风）",
				"tagline": "深蓝黑底 · 冰蓝霓虹 · 玻璃面板 · J.A.R.V.I.S. 呼吸徽标",
				"description": "钢铁侠智能管家 Jarvis 风格的 HUD 皮肤：深空蓝黑底色与冰蓝霓虹强调色重映射到全部 dsh token，玻璃拟态面板、HUD 折角、暗色网格背景、青色发光滚动条；聊天区中央悬浮呼吸明暗的 J.A.R.V.I.S. 徽标字（Orbitron 科技字体），模型思考期间其下浮现 FOR YOU, SIR, ALWAYS 应答小字并同步呼吸，输出完成后淡出。",
				"tags": ["jarvis", "hud", "cyan", "tech", "glass"],
				"accent": "#00d4ff",
				"bodyAttr": "data-dsh-jarvis",
				"package": "@linxin666/dsh-client-ui-skin-jarvis",
				"order": 99
			},
`;

let source = readFileSync(target, "utf8");
const bom = source.charCodeAt(0) === 0xfeff ? "\uFEFF" : "";
if (bom !== "") source = source.slice(1);

if (source.includes('"id": "jarvis"')) {
  console.log("already patched — no-op");
  process.exit(0);
}

const anchor = 'const SKIN_CENTER_ENTRIES = [\n\t\t\t{';
if (!source.includes(anchor)) {
  console.error("anchor not found — skin-center layout changed, patch manually");
  process.exit(1);
}

const patched = source.replace(
  anchor,
  'const SKIN_CENTER_ENTRIES = [\n' + entry + '\t\t\t{'
);
writeFileSync(target, bom + patched, "utf8");
console.log("patched OK:", target);
