/* ================================================================
   CATEGORY_REGISTRY：item/index.htmlのCATS配列を移植（fileフィールドは
   廃止——SPAではファイルではなくルートで遷移する）。楽譜（music_sheet）は
   元のダッシュボードでも独立した「楽譜コンプリート管理」セクション扱い
   だったため section:'special' を付けている（他12件は section:'grid'）。
   MUSIC_SHEETSはITEMS_DATAと異なるフィールド（入手方法・難易度・音楽キー等）
   を持つため、router-registry.jsはsection:'special'のとき汎用category-view.js
   ではなく専用のmusic-sheet-view.jsへルーティングする（item_cost.htmlの
   cost-view.jsと同じ「関連するが別モジュール」という扱い）。
   iconのSVGフォールバックは元実装でも実質未使用（全カテゴリがimgを
   持つため）だったので、img（Wikia画像URL）だけを採用している。
   ================================================================ */
export const CATEGORY_REGISTRY = [
  { key: 'outfit', name: 'アウトフィット', nameEn: 'Outfit', nameZh: '服装', img: 'assets/item-icons/icon_pants_default-17a002.webp', section: 'grid' },
  { key: 'shoes', name: 'シューズ', nameEn: 'Shoes', nameZh: '鞋子', img: 'assets/item-icons/peeking_postman_shoes_icon-5998b5.webp', section: 'grid' },
  { key: 'mask', name: 'マスク', nameEn: 'Mask', nameZh: '面具', img: 'assets/item-icons/icon_mask_default-2c8024.webp', section: 'grid' },
  { key: 'face_accessory', name: 'フェイスアクセサリー', nameEn: 'Face Accessory', nameZh: '面部配饰', img: 'assets/item-icons/rejectingvoyager_3-cc9d24.webp', section: 'grid' },
  { key: 'necklace', name: 'ネックレス', nameEn: 'Necklace', nameZh: '项链', img: 'assets/item-cat/necklace.webp', section: 'grid' },
  { key: 'hairstyle', name: 'ヘアスタイル', nameEn: 'Hairstyle', nameZh: '发型', img: 'assets/item-icons/icon_hair_default-b35ae9.webp', section: 'grid' },
  { key: 'hair_accessory', name: 'ヘアアクセサリー', nameEn: 'Hair Accessory', nameZh: '发饰', img: 'assets/item-icons/mimi_4117_07_chill_sunbather_hat-bd1577.webp', section: 'grid' },
  { key: 'head_accessory', name: 'ヘッドアクセサリー', nameEn: 'Head Accessory', nameZh: '头饰', img: 'assets/item-icons/mimi_4117_04_hairtousle_teen_hat-8bc681.webp', section: 'grid' },
  { key: 'cape', name: 'ケープ', nameEn: 'Cape', nameZh: '斗篷', img: 'assets/item-icons/cape_category_ray-341c80.webp', section: 'grid' },
  { key: 'portable_item', name: '持ち運べるアイテム', nameEn: 'Props', nameZh: '可携带道具', img: 'assets/item-icons/laughinglightcatcher_2-f97565.webp', section: 'grid' },
  { key: 'large_placeable', name: '大きい設置アイテム', nameEn: 'Large Placeable Items', nameZh: '大型摆放道具', img: 'assets/item-icons/sunlight_manta_float_icon-6bbc29.webp', section: 'grid' },
  { key: 'small_placeable', name: '小さい設置アイテム', nameEn: 'Small Placeable Items', nameZh: '小型摆放道具', img: 'assets/item-icons/icon_prop_vault_lantern-2b89c7.webp', section: 'grid' },
  { key: 'music_sheet', name: '楽譜', nameEn: 'Music Sheets', nameZh: '乐谱', icon: 'i-sheet-music', section: 'special' },
];
