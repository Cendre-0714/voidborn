// 回归测试：node tests/spirit-tree-layout.test.mjs
// 2026-12-28 汇聚季格子型树 nw/n/ne 链接成环，computeTreeLayout 无访问守卫
// 无限递归，整个先祖图鉴加载失败（用户反馈「动作也没有，兑换树也是错的」）。
// 此处锁死：全部先祖布局计算不抛错 + 汇聚季四树总价/动作节点与兑换图一致。
import assert from 'node:assert/strict';
import { computeTreeLayout } from '../features/spirit-catalog/spirit-catalog-state.js';
import { SPIRIT_TREE_DATA } from '../features/spirit-catalog/data/spirit-tree-data.js';

let passed = 0;
for (const s of SPIRIT_TREE_DATA) {
  computeTreeLayout(s); // 不抛错即通过（成环数据靠访问守卫终止）
  passed += 1;
}

const expected = {
  '完美训斥学员': 115,
  '芬芳白日梦林务员': 115,
  '哼唱怯懦学员': 75,
  '火爆轻笑斥候': 97,
};
for (const [nameZh, total] of Object.entries(expected)) {
  const s = SPIRIT_TREE_DATA.find((x) => x.nameZh === nameZh);
  assert.ok(s, `${nameZh} 存在`);
  const sum = s.nodes.reduce((a, n) => a + (n.cost?.sc || 0), 0);
  assert.equal(sum, total, `${nameZh} 季蜡总价`);
  const actions = s.nodes.filter((n) => n.itemType === 'Emote' || n.itemType === 'Call');
  assert.ok(actions.length >= 1, `${nameZh} 有动作/呼唤节点`);
  const friendship = s.nodes.filter((n) => n.itemName === 'Friendship');
  assert.equal(friendship.length, 1, `${nameZh} 有好友动作节点`);
  passed += 4;
}
console.log(`spirit-tree-layout: ${passed} passed`);
