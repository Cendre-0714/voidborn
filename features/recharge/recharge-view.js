/* 道具回能速度（#/recharge）：以一格能量为单位，秒数越小回能越快。 */
const ITEMS=[
['篝火','Bonfire','焚火',1.6,'CharSkyKid_Prop_AP04Bonfire.png'],
['三层蛋糕','Three-tier Cake','三段ケーキ',1.7,'CharSkyKid_Prop_BirthdayCake_Giant.png'],
['火把（手持）','Torch (held)','トーチ（手持ち）',1.7,'CharSkyKid_Prop_AP10Torch_01.png'],
['玩偶类道具','Plush Prop','ぬいぐるみ系アイテム',2.1,null],
['方形火盆','Square Brazier','四角い火鉢',3.2,'CharSkyKid_Prop_AP10Brazier_01.png'],
['大锅','Cauldron','大鍋',3.2,'CharSkyKid_Prop_MischiefCauldron.png'],
['盾牌类道具','Shield Prop','盾系アイテム',3.8,'CharSkyKid_Prop_AP27Shield.png'],
['吊灯架','Chandelier','シャンデリア',5.5,'CharSkyKid_Prop_AP24Chandelier.png'],
['蜡烛台','Candle Light','燭台',5.5,'CharSkyKid_Prop_StoneCandleLight.png'],
['长杖火把','Torch Staff','杖トーチ',5.8,null],
['袋类道具','Sack Prop','袋系アイテム',6.9,null],
['帐篷（侧）','Tent (side)','テント（横）',7.5,'CharSkyKid_Prop_AP10Tent_01.png'],
['吊床','Hammock','ハンモック',8.0,'CharSkyKid_Prop_AP10Hammock_01.png'],
['椅子','Chair','椅子',8.4,'CharSkyKid_Prop_AP22Chair.png'],
['圆顶帐篷','Dome Tent','ドームテント',9.4,'CharSkyKid_Prop_Tent_01.png'],
['蛋糕','Cake','ケーキ',11.4,null],
['石窑类道具','Stone Oven Prop','石窯系アイテム',18.7,'CharSkyKid_Prop_StoneKitchenOven.png'],
['蜡烛灯','Candle Lantern','キャンドルランタン',19.8,'CharSkyKid_Prop_Lantern.png'],
['喷泉','Fountain','噴水',19.8,'CharSkyKid_Prop_ButterflyFountain.png'],
['火炬棒','Torch Stick','トーチ棒',20.3,'CharSkyKid_Prop_CompetitionTorch.png'],
['帐篷（另一面）','Tent (other side)','テント（反対側）',23.3,'CharSkyKid_Prop_AP24Tent.png'],
['枝条餐桌','Branch Dining Table','枝のダイニングテーブル',25.3,null],
['火焰提灯','Flame Lantern','炎ランタン',34.4,null],
['切片蛋糕','Cake Slice','ケーキ（一切れ）',53.2,null],
['水壶','Kettle','ケトル',78.2,'CharSkyKid_Prop_AP17Kettle.png'],
];
let el=null;
export function mount(c){el=c;render();}
export function unmount(){el=null;}
function render(){
 const lang=document.documentElement.lang||'';
 const idx=lang.startsWith('en')?1:(lang.startsWith('ja')?2:0);
 const title=idx===1?'Prop Recharge Speed':(idx===2?'設置アイテムの回復速度':'道具回能速度');
 const sub=idx===1?'Seconds to recharge one wedge of energy · fastest first · v0.36.0':(idx===2?'エネルギー1目盛りの回復秒数・速い順・v0.36.0':'回满一格能量所需秒数 · 快到慢 · 0.36.0');
 el.innerHTML=`<div class="rc-wrap"><style>
 .rc-wrap{max-width:980px;margin:0 auto;padding:18px 14px 90px}
 .rc-wrap h1{font-size:28px;margin:4px 0 6px}.rc-sub{opacity:.68;font-size:13px;margin-bottom:16px}
 .rc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
 .rc-card{padding:12px;text-align:center}
 .rc-thumb{aspect-ratio:1;border-radius:12px;display:grid;place-items:center;background:var(--fj-thumb,#DCE9F2);overflow:hidden}
 .rc-thumb img{width:86%;height:86%;object-fit:contain}
 .rc-name{font-weight:700;margin:9px 0 3px;font-size:14px;line-height:1.35}
 .rc-sec{font-weight:800;font-size:20px;color:var(--fj-accent,#3A617E)}
 .rc-rank{font-size:11px;opacity:.55;letter-spacing:.14em}
 @media(max-width:760px){.rc-grid{grid-template-columns:repeat(auto-fill,minmax(104px,1fr))}.rc-wrap h1{font-size:23px}}
 </style><h1>${title}</h1><p class="rc-sub">${sub}</p><div class="rc-grid">
 ${ITEMS.map((it,i)=>`<article class="rc-card"><div class="rc-rank">#${i+1}</div><div class="rc-thumb">${it[4]?`<img loading="lazy" src="assets/sky-icons/${it[4]}" alt="">`:''}</div><div class="rc-name">${it[idx]}</div><div class="rc-sec">${it[3].toFixed(1)}s</div></article>`).join('')}
 </div></div>`;
}
