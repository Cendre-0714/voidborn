// 回归：手机窄屏兑换树三列完整可见 + 呼唤图标声波（2026-12-28 用户截图）
// node tests/mobile-tree-layout.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const css = readFileSync(new URL('../css/spirit-catalog.css', import.meta.url), 'utf8');
assert.match(css, /\.tier-grid-row\.is-cols \{[^}]*minmax\(0, 1fr\)/, '列宽 1fr 均分');
assert.match(css, /@media \(max-width: 480px\)[\s\S]*\.tier-grid-row \.tree-node \{ width: min\(58px, 17vw\)/, '窄屏节点缩放');
assert.match(css, /\.tier-grid-row\.is-cols > \* \{ min-width: 0; \}/, '网格项可收缩');
const state = readFileSync(new URL('../features/spirit-catalog/spirit-catalog-state.js', import.meta.url), 'utf8');
assert.match(state, /Call: 'sc-i-call'/, '呼唤兜底声波图标非铃铛');
const { SPIRIT_TREE_DATA } = await import('../features/spirit-catalog/data/spirit-tree-data.js');
const counts = { '完美训斥学员': 12, '芬芳白日梦林务员': 12, '哼唱怯懦学员': 12, '火爆轻笑斥候': 13 };
for (const [name, n] of Object.entries(counts)) {
  const s = SPIRIT_TREE_DATA.find((x) => x.nameZh === name);
  assert.equal(s.nodes.length, n, `${name} 节点数`);
  assert.equal(s.gridCols, 3, `${name} 三列`);
}
console.log('mobile-tree-layout: all passed');
