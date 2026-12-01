import { AuthorRelation, Language, VillageTag } from './types';

export const UI_TEXT: Record<
  Language,
  {
    appSubtitle: string;
    searchPlaceholder: string;
    provinceLabel: string;
    districtLabel: string;
    villageLabel: string;
    selectProvince: string;
    selectDistrict: string;
    selectVillage: string;
    selectProvinceOrDistrictFirst: string;
    allProvinces: string;
    featuredTitle: string;
    findVillageCta: string;
    resetView: string;
    mapStyleStreet: string;
    mapStyleSatellite: string;
    yourVillageBanner: string;
    aboutVillage: string;
    communityPosts: string;
    noPostsYet: string;
    addPostButton: string;
    addVillageButton: string;
    shareButton: string;
    copiedLink: string;
    postModalTitle: string;
    authorNameLabel: string;
    authorNamePlaceholder: string;
    relationLabel: string;
    photoLabel: string;
    photoUploadHint: string;
    photoOrPreset: string;
    tagsLabel: string;
    storyLabel: string;
    storyPlaceholder: string;
    submitPost: string;
    cancel: string;
    addVillageTitle: string;
    addVillageSubtitle: string;
    pickLocationHint: string;
    pickedCoords: string;
    villageNameLo: string;
    villageNameEn: string;
    villageNameJa: string;
    villageTaglinePlaceholder: string;
    villageDescPlaceholder: string;
    createVillageSubmit: string;
    villageCountLabel: string;
    postsCountLabel: string;
    clickMapToPick: string;
    confirmPinLocation: string;
    expandSearch: string;
    collapseSearch: string;
    relations: Record<AuthorRelation, string>;
    tags: Record<VillageTag, string>;
    provincesUnit: string;
    districtsUnit: string;
    villagesUnit: string;
    welcomeHint: string;
    newBadge: string;
    loadingDataset: string;
    approxGeoNotice: string;
    officialCodeLabel: string;
    searchMatchesHint: string;
    publicMediaTitle: string;
    publicMediaLoading: string;
    publicMediaEmpty: string;
    nearbyWikiTitle: string;
    readOnWikipedia: string;
    photoCreditPrefix: string;
    nearbyPhotosHint: string;
  }
> = {
  ja: {
    appSubtitle: 'みんなで作るラオス全土の村図鑑',
    searchPlaceholder: '全8,509村から検索（例: ທາດຫຼວງ, Nongping, タート）',
    provinceLabel: '県（ແຂວງ）',
    districtLabel: '地区・郡（ເມືອງ）',
    villageLabel: '村（ບ້ານ）',
    selectProvince: '県を選ぶ（全18県）',
    selectDistrict: '地区・郡を選ぶ',
    selectVillage: '村を選ぶ',
    selectProvinceOrDistrictFirst: '先に地区・郡を選ぶと村一覧が表示されます',
    allProvinces: 'ラオス全土',
    featuredTitle: '注目の村へひとっ飛び',
    findVillageCta: 'この村へズーム！',
    resetView: 'ラオス全土へ戻る',
    mapStyleStreet: '地図',
    mapStyleSatellite: '衛星写真',
    yourVillageBanner: 'あなたの村はこんな村です',
    aboutVillage: '村の紹介',
    communityPosts: 'みんなの投稿・写真',
    noPostsYet: 'まだ投稿がありません。この村の最初の写真や特徴を書き込んでみませんか？',
    addPostButton: '写真・特徴を書き込む',
    addVillageButton: '新しい村を登録',
    shareButton: '村をシェア',
    copiedLink: '村のリンクをコピーしました！',
    postModalTitle: '村の情報を書き込む',
    authorNameLabel: 'ニックネーム',
    authorNamePlaceholder: '例：ソムチャイ / さくら',
    relationLabel: 'この村との関係',
    photoLabel: '写真を追加（任意）',
    photoUploadHint: '端末から写真を選ぶ',
    photoOrPreset: 'またはラオスの風景サンプルから選ぶ',
    tagsLabel: '村の特徴タグ',
    storyLabel: 'この村の特徴・おすすめ・思い出',
    storyPlaceholder: '名物料理、きれいな景色、お祭り、行き方など自由に書いてください！',
    submitPost: '投稿する',
    cancel: 'キャンセル',
    addVillageTitle: '地図にない村を登録する',
    addVillageSubtitle: '地図をクリックしてピンを置き、村の名前を教えてください',
    pickLocationHint: '地図上の村の場所をタップしてください',
    pickedCoords: '選択中の位置',
    villageNameLo: '村の名前（ラオス語・例: ບ້ານ...）',
    villageNameEn: '村の名前（ローマ字・英語）',
    villageNameJa: '村の名前（日本語読み・任意）',
    villageTaglinePlaceholder: 'ひとこと紹介（例：メコン川と夕日がきれいな村）',
    villageDescPlaceholder: 'この村はどんなところですか？',
    createVillageSubmit: 'この村を地図に登録する',
    villageCountLabel: '登録された村',
    postsCountLabel: '投稿',
    clickMapToPick: '地図上をタップして村の位置を指定中...',
    confirmPinLocation: 'この場所に決める',
    expandSearch: '村をさがす',
    collapseSearch: '閉じる',
    relations: {
      native: 'この村の出身',
      resident: '在住',
      family: '家族・親戚の村',
      visitor: '旅で訪問',
    },
    tags: {
      nature: '自然・滝',
      food: 'グルメ',
      craft: '織物・工芸',
      temple: 'お寺・歴史',
      river: '川・メコン',
      coffee: 'コーヒー・茶',
      festival: 'お祭り',
      mountain: '山・高原',
    },
    provincesUnit: '県',
    districtsUnit: '地区',
    villagesUnit: '村',
    welcomeHint: '県 → 地区 → 村を選ぶと、地図がぐっとズームします',
    newBadge: '新着',
    loadingDataset: 'ラオス全8,509村のデータを読み込み中...',
    approxGeoNotice: '※ この村は地区の中心付近に仮配置しています',
    officialCodeLabel: '行政コード',
    searchMatchesHint: '件ヒット',
    publicMediaTitle: '周辺のパブリック写真・情報',
    publicMediaLoading: 'Wikimedia / Wikipedia から周辺の公開情報を取得中...',
    publicMediaEmpty: 'この半径内に公開ジオタグ写真はまだありません。ぜひ最初の写真を投稿してください！',
    nearbyWikiTitle: '周辺のWikipedia記事',
    readOnWikipedia: 'Wikipediaで読む',
    photoCreditPrefix: '写真',
    nearbyPhotosHint: 'タップすると上部で拡大表示',
  },
  lo: {
    appSubtitle: 'ແຜນທີ່ບ້ານທົ່ວປະເທດລາວ ທີ່ທຸກຄົນຮ່ວມກັນສ້າງ',
    searchPlaceholder: 'ຄົ້ນຫາຈາກທັງໝົດ 8,509 ບ້ານ (ເຊັ່ນ: ທາດຫຼວງ, ໜອງປິງ)...',
    provinceLabel: 'ແຂວງ',
    districtLabel: 'ເມືອງ',
    villageLabel: 'ບ້ານ',
    selectProvince: 'ເລືອກແຂວງ (18 ແຂວງ)',
    selectDistrict: 'ເລືອກເມືອງ',
    selectVillage: 'ເລືອກບ້ານ',
    selectProvinceOrDistrictFirst: 'ກະລຸນາເລືອກເມືອງກ່ອນ ເພື່ອເບິ່ງລາຍຊື່ບ້ານ',
    allProvinces: 'ທົ່ວປະເທດລາວ',
    featuredTitle: 'ບ້ານແນະນຳ',
    findVillageCta: 'ໄປເບິ່ງບ້ານນີ້!',
    resetView: 'ເບິ່ງທົ່ວປະເທດ',
    mapStyleStreet: 'ແຜນທີ່',
    mapStyleSatellite: 'ດາວທຽມ',
    yourVillageBanner: 'ບ້ານຂອງເຈົ້າເປັນແບບນີ້',
    aboutVillage: 'ກ່ຽວກັບບ້ານນີ້',
    communityPosts: 'ຂໍ້ມູນ ແລະ ຮູບພາບຈາກທຸກຄົນ',
    noPostsYet: 'ຍັງບໍ່ມີໂພສເທື່ອ. ມາຂຽນຂໍ້ມູນ ແລະ ລົງຮູບທຳອິດຂອງບ້ານນີ້ກັນເລີຍ!',
    addPostButton: 'ຂຽນຂໍ້ມູນ / ເພີ່ມຮູບ',
    addVillageButton: 'ເພີ່ມບ້ານໃໝ່',
    shareButton: 'ແຊຣ໌ບ້ານນີ້',
    copiedLink: 'ຄັດລອກລິ້ງບ້ານແລ້ວ!',
    postModalTitle: 'ຂຽນຂໍ້ມູນກ່ຽວກັບບ້ານ',
    authorNameLabel: 'ຊື່ຫຼິ້ນ',
    authorNamePlaceholder: 'ຕົວຢ່າງ: ສົມຊາຍ / ນາງຄຳ',
    relationLabel: 'ຄວາມກ່ຽວຂ້ອງກັບບ້ານ',
    photoLabel: 'ເພີ່ມຮູບພາບ (ຖ້າມີ)',
    photoUploadHint: 'ເລືອກຮູບຈາກເຄື່ອງ',
    photoOrPreset: 'ຫຼື ເລືອກຮູບຕົວຢ່າງທິວທັດລາວ',
    tagsLabel: 'ຈຸດເດັ່ນຂອງບ້ານ',
    storyLabel: 'ເລົ່າເລື່ອງ ຫຼື ຈຸດເດັ່ນຂອງບ້ານນີ້',
    storyPlaceholder: 'ອາຫານແຊບ, ທິວທັດງາມ, ບຸນປະເພນີ, ຫຼື ຄວາມຊົງຈຳ...',
    submitPost: 'ໂພສຂໍ້ມູນ',
    cancel: 'ຍົກເລີກ',
    addVillageTitle: 'ເພີ່ມບ້ານທີ່ຍັງບໍ່ມີໃນແຜນທີ່',
    addVillageSubtitle: 'ກົດໃສ່ແຜນທີ່ເພື່ອປັກໝຸດ ແລະ ໃສ່ຊື່ບ້ານ',
    pickLocationHint: 'ກົດໃສ່ແຜນທີ່ເພື່ອເລືອກຕຳແໜ່ງບ້ານ',
    pickedCoords: 'ພິກັດທີ່ເລືອກ',
    villageNameLo: 'ຊື່ບ້ານ (ພາສາລາວ ເຊັ່ນ: ບ້ານ...)',
    villageNameEn: 'ຊື່ບ້ານ (ພາສາອັງກິດ / ໂຣມັນ)',
    villageNameJa: 'ຊື່ບ້ານ (ພາສາຍີ່ປຸ່ນ - ຖ້າມີ)',
    villageTaglinePlaceholder: 'ຄຳອະທິບາຍສັ້ນໆ (ເຊັ່ນ: ບ້ານແຄມຂອງທີ່ງຽບສະຫງົບ)',
    villageDescPlaceholder: 'ບ້ານນີ້ມີຈຸດເດັ່ນຫຍັງແດ່?',
    createVillageSubmit: 'ບັນທຶກບ້ານໃສ່ແຜນທີ່',
    villageCountLabel: 'ບ້ານ',
    postsCountLabel: 'ໂພສ',
    clickMapToPick: 'ກຳລັງເລືອກຕຳແໜ່ງບ້ານໃນແຜນທີ່...',
    confirmPinLocation: 'ຢືນຢັນຕຳແໜ່ງນີ້',
    expandSearch: 'ຄົ້ນຫາບ້ານ',
    collapseSearch: 'ປິດ',
    relations: {
      native: 'ຄົນບ້ານນີ້',
      resident: 'ອາໄສຢູ່ທີ່ນີ້',
      family: 'ບ້ານພີ່ນ້ອງ',
      visitor: 'ເຄີຍໄປທ່ຽວ',
    },
    tags: {
      nature: 'ທຳມະຊາດ',
      food: 'ອາຫານແຊບ',
      craft: 'ຫັດຖະກຳ',
      temple: 'ວັດວາອາຮາມ',
      river: 'ແມ່ນ້ຳ',
      coffee: 'ກາເຟ / ຊາ',
      festival: 'ບຸນປະເພນີ',
      mountain: 'ພູເຂົາ',
    },
    provincesUnit: 'ແຂວງ',
    districtsUnit: 'ເມືອງ',
    villagesUnit: 'ບ້ານ',
    welcomeHint: 'ເລືອກ ແຂວງ → ເມືອງ → ບ້ານ ເພື່ອຊູມໄປຫາບ້ານຂອງເຈົ້າ',
    newBadge: 'ໃໝ່',
    loadingDataset: 'ກຳລັງໂຫຼດຂໍ້ມູນ 8,509 ບ້ານທົ່ວປະເທດລາວ...',
    approxGeoNotice: '※ ຕຳແໜ່ງບ້ານນີ້ສະແດງໂດຍປະມານໃກ້ໃຈກາງເມືອງ',
    officialCodeLabel: 'ລະຫັດບ້ານ',
    searchMatchesHint: 'ບ້ານທີ່ພົບ',
    publicMediaTitle: 'ຮູບພາບ ແລະ ຂໍ້ມູນສາທາລະນະໃກ້ຄຽງ',
    publicMediaLoading: 'ກຳລັງຄົ້ນຫາຮູບພາບຈາກ Wikimedia / Wikipedia...',
    publicMediaEmpty: 'ຍັງບໍ່ມີຮູບສາທາລະນະໃນບໍລິເວນນີ້. ມາລົງຮູບທຳອິດກັນເລີຍ!',
    nearbyWikiTitle: 'ບົດຄວາມ Wikipedia ໃກ້ຄຽງ',
    readOnWikipedia: 'ອ່ານໃນ Wikipedia',
    photoCreditPrefix: 'ຮູບ',
    nearbyPhotosHint: 'ກົດເພື່ອເບິ່ງຮູບໃຫຍ່',
  },
  en: {
    appSubtitle: 'Community Map of All 8,509 Laos Villages',
    searchPlaceholder: 'Search 8,509 villages (Lao / EN / JP)...',
    provinceLabel: 'Province (Khwaeng)',
    districtLabel: 'District (Muang)',
    villageLabel: 'Village (Ban)',
    selectProvince: 'Select Province (18)',
    selectDistrict: 'Select District',
    selectVillage: 'Select Village',
    selectProvinceOrDistrictFirst: 'Select a District first to browse villages',
    allProvinces: 'All of Laos',
    featuredTitle: 'Fly to a Featured Village',
    findVillageCta: 'Zoom to Village',
    resetView: 'Full Laos View',
    mapStyleStreet: 'Map',
    mapStyleSatellite: 'Satellite',
    yourVillageBanner: 'Meet Your Village',
    aboutVillage: 'About This Village',
    communityPosts: 'Community Stories & Photos',
    noPostsYet: 'No stories yet. Be the first to share a photo or story from this village!',
    addPostButton: 'Add Photo & Info',
    addVillageButton: 'Add Missing Village',
    shareButton: 'Share',
    copiedLink: 'Village link copied!',
    postModalTitle: 'Share About This Village',
    authorNameLabel: 'Your Name / Nickname',
    authorNamePlaceholder: 'e.g., Somchai / Sakura',
    relationLabel: 'Connection to Village',
    photoLabel: 'Add a Photo (optional)',
    photoUploadHint: 'Upload from device',
    photoOrPreset: 'Or pick a Laos scenic preset',
    tagsLabel: 'Village Highlights',
    storyLabel: 'What makes this village special?',
    storyPlaceholder: 'Local food, scenic spots, festivals, crafts, or memories...',
    submitPost: 'Publish Story',
    cancel: 'Cancel',
    addVillageTitle: 'Register a New Village',
    addVillageSubtitle: 'Tap the map to drop a pin and put your village on the map',
    pickLocationHint: 'Tap anywhere on the map to set the village pin',
    pickedCoords: 'Selected Coordinates',
    villageNameLo: 'Village Name (Lao script, e.g., ບ້ານ...)',
    villageNameEn: 'Village Name (Romanized / English)',
    villageNameJa: 'Village Name (Japanese, optional)',
    villageTaglinePlaceholder: 'Short tagline (e.g., Peaceful village on the Mekong)',
    villageDescPlaceholder: 'Describe what makes this village special...',
    createVillageSubmit: 'Add Village to Map',
    villageCountLabel: 'Villages',
    postsCountLabel: 'Stories',
    clickMapToPick: 'Tap the map to place your village pin...',
    confirmPinLocation: 'Use This Location',
    expandSearch: 'Find a Village',
    collapseSearch: 'Hide',
    relations: {
      native: 'From Here',
      resident: 'Lives Here',
      family: 'Family Village',
      visitor: 'Visited',
    },
    tags: {
      nature: 'Nature & Falls',
      food: 'Local Food',
      craft: 'Weaving & Craft',
      temple: 'Temple & History',
      river: 'River & Mekong',
      coffee: 'Coffee & Tea',
      festival: 'Festival',
      mountain: 'Mountains',
    },
    provincesUnit: 'provinces',
    districtsUnit: 'districts',
    villagesUnit: 'villages',
    welcomeHint: 'Choose Province → District → Village to fly right to the pin',
    newBadge: 'New',
    loadingDataset: 'Loading all 8,509 Laos villages...',
    approxGeoNotice: '※ Approximate location near district center',
    officialCodeLabel: 'Village Code',
    searchMatchesHint: 'matches',
    publicMediaTitle: 'Nearby Public Photos & Info',
    publicMediaLoading: 'Fetching nearby Wikimedia Commons & Wikipedia data...',
    publicMediaEmpty: 'No geotagged public photos nearby yet. Be the first to upload one!',
    nearbyWikiTitle: 'Nearby Wikipedia Articles',
    readOnWikipedia: 'Read on Wikipedia',
    photoCreditPrefix: 'Photo',
    nearbyPhotosHint: 'Tap to preview above',
  },
};
