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
    lddSectionTitle: string;
    lddMoreAreaNews: string;
    lddGuidesLabel: string;
    openFullBanDai: string;
  }
> = {
  ja: {
    appSubtitle: 'ラオス全土の村アーカイブ',
    searchPlaceholder: '村名・地区名・行政コードで検索',
    provinceLabel: '県（ແຂວງ）',
    districtLabel: '地区・郡（ເມືອງ）',
    villageLabel: '村（ບ້ານ）',
    selectProvince: '県を選択（全18県）',
    selectDistrict: '地区・郡を選択',
    selectVillage: '村を選択',
    selectProvinceOrDistrictFirst: '先に地区・郡を選択してください',
    allProvinces: 'ラオス全土',
    featuredTitle: '代表的な村',
    findVillageCta: '地図で表示',
    resetView: '全土表示に戻す',
    mapStyleStreet: '地図',
    mapStyleSatellite: '衛星写真',
    yourVillageBanner: '村のプロフィール',
    aboutVillage: '概要',
    communityPosts: '村の記録・投稿',
    noPostsYet: 'まだ記録がありません。この村の写真や特徴を書き込めます。',
    addPostButton: '写真・特徴を記録する',
    addVillageButton: '村を登録',
    shareButton: 'URLをコピー',
    copiedLink: '村のURLをコピーしました',
    postModalTitle: '村の記録を追加',
    authorNameLabel: '名前・ニックネーム',
    authorNamePlaceholder: '例：ソムチャイ / さくら',
    relationLabel: 'この村との関係',
    photoLabel: '写真（任意）',
    photoUploadHint: '端末から写真を選択',
    photoOrPreset: '風景サンプルから選択',
    tagsLabel: '特徴タグ',
    storyLabel: '村の特徴・見どころ・メモ',
    storyPlaceholder: '名物料理、風景、お祭り、アクセス方法などをご記入ください。',
    submitPost: '記録を保存',
    cancel: 'キャンセル',
    addVillageTitle: '新しい村を地図に登録',
    addVillageSubtitle: '指定した位置に村の情報を追加します',
    pickLocationHint: '地図上の村の位置をクリックしてください',
    pickedCoords: '選択位置',
    villageNameLo: '村名（ラオス語・例: ບ້ານ...）',
    villageNameEn: '村名（英語・ローマ字）',
    villageNameJa: '村名（日本語・任意）',
    villageTaglinePlaceholder: 'ひとこと概要（例：メコン川沿いの静かな村）',
    villageDescPlaceholder: 'この村の立地や特徴をご記入ください。',
    createVillageSubmit: '地図に登録する',
    villageCountLabel: '村数',
    postsCountLabel: '投稿',
    clickMapToPick: '地図上をクリックして村の位置を指定してください',
    confirmPinLocation: 'この位置に決定',
    expandSearch: '村を検索',
    collapseSearch: '閉じる',
    relations: {
      native: '出身',
      resident: '在住',
      family: '家族・親戚の村',
      visitor: '訪問',
    },
    tags: {
      nature: '自然・滝',
      food: '食文化',
      craft: '織物・工芸',
      temple: '寺院・歴史',
      river: '河川・メコン',
      coffee: '珈琲・茶',
      festival: '祭事',
      mountain: '山岳・高原',
    },
    provincesUnit: '県',
    districtsUnit: '地区',
    villagesUnit: '村',
    welcomeHint: '行政区画から絞り込む',
    newBadge: 'ユーザー登録',
    loadingDataset: 'ラオス全8,509村のデータを読み込み中',
    approxGeoNotice: '位置情報は地区中心付近の概算座標です',
    officialCodeLabel: '行政コード',
    searchMatchesHint: '件一致',
    publicMediaTitle: '周辺の公開写真・Wikipedia',
    publicMediaLoading: '周辺の公開情報を取得中...',
    publicMediaEmpty: '半径10km以内に公開ジオタグ写真は見つかりませんでした。',
    nearbyWikiTitle: '周辺のWikipedia記事',
    readOnWikipedia: 'Wikipedia',
    photoCreditPrefix: '撮影',
    nearbyPhotosHint: '選択すると上部に表示',
    lddSectionTitle: 'Lao Daily Digest 関連記事',
    lddMoreAreaNews: 'エリア一覧',
    lddGuidesLabel: '関連実用ガイド',
    openFullBanDai: 'Ban Dai? で大きく開く',
  },
  lo: {
    appSubtitle: 'ຖານຂໍ້ມູນບ້ານທົ່ວປະເທດລາວ',
    searchPlaceholder: 'ຄົ້ນຫາຊື່ບ້ານ, ເມືອງ ຫຼື ລະຫັດບ້ານ',
    provinceLabel: 'ແຂວງ',
    districtLabel: 'ເມືອງ',
    villageLabel: 'ບ້ານ',
    selectProvince: 'ເລືອກແຂວງ (18 ແຂວງ)',
    selectDistrict: 'ເລືອກເມືອງ',
    selectVillage: 'ເລືອກບ້ານ',
    selectProvinceOrDistrictFirst: 'ກະລຸນາເລືອກເມືອງກ່ອນ',
    allProvinces: 'ທົ່ວປະເທດລາວ',
    featuredTitle: 'ບ້ານທີ່ໜ້າສົນໃຈ',
    findVillageCta: 'ສະແດງໃນແຜນທີ່',
    resetView: 'ເບິ່ງທົ່ວປະເທດ',
    mapStyleStreet: 'ແຜນທີ່',
    mapStyleSatellite: 'ດາວທຽມ',
    yourVillageBanner: 'ຂໍ້ມູນບ້ານ',
    aboutVillage: 'ຂໍ້ມູນທົ່ວໄປ',
    communityPosts: 'ບັນທຶກ ແລະ ຮູບພາບຈາກຊຸມຊົນ',
    noPostsYet: 'ຍັງບໍ່ມີບັນທຶກເທື່ອ. ທ່ານສາມາດເພີ່ມຂໍ້ມູນ ແລະ ຮູບພາບຂອງບ້ານນີ້ໄດ້.',
    addPostButton: 'ເພີ່ມຂໍ້ມູນ ແລະ ຮູບພາບ',
    addVillageButton: 'ເພີ່ມບ້ານ',
    shareButton: 'ຄັດລອກລິ້ງ',
    copiedLink: 'ຄັດລອກລິ້ງບ້ານແລ້ວ',
    postModalTitle: 'ເພີ່ມຂໍ້ມູນກ່ຽວກັບບ້ານ',
    authorNameLabel: 'ຊື່ ຫຼື ຊື່ຫຼິ້ນ',
    authorNamePlaceholder: 'ຕົວຢ່າງ: ສົມຊາຍ / ນາງຄຳ',
    relationLabel: 'ຄວາມກ່ຽວຂ້ອງກັບບ້ານ',
    photoLabel: 'ຮູບພາບ (ຖ້າມີ)',
    photoUploadHint: 'ເລືອກຮູບຈາກເຄື່ອງ',
    photoOrPreset: 'ເລືອກຮູບຕົວຢ່າງ',
    tagsLabel: 'ໝວດໝູ່ຈຸດເດັ່ນ',
    storyLabel: 'ຂໍ້ມູນ ຫຼື ຈຸດເດັ່ນຂອງບ້ານ',
    storyPlaceholder: 'ອາຫານພື້ນເມືອງ, ທິວທັດ, ບຸນປະເພນີ ຫຼື ການເດີນທາງ.',
    submitPost: 'ບັນທຶກຂໍ້ມູນ',
    cancel: 'ຍົກເລີກ',
    addVillageTitle: 'ເພີ່ມບ້ານໃໝ່ໃສ່ແຜນທີ່',
    addVillageSubtitle: 'ລະບຸຊື່ ແລະ ຂໍ້ມູນຂອງບ້ານໃນພິກັດທີ່ເລືອກ',
    pickLocationHint: 'ກົດໃສ່ແຜນທີ່ເພື່ອເລືອກຕຳແໜ່ງບ້ານ',
    pickedCoords: 'ພິກັດທີ່ເລືອກ',
    villageNameLo: 'ຊື່ບ້ານ (ພາສາລາວ ເຊັ່ນ: ບ້ານ...)',
    villageNameEn: 'ຊື່ບ້ານ (ພາສາອັງກິດ / ໂຣມັນ)',
    villageNameJa: 'ຊື່ບ້ານ (ພາສາຍີ່ປຸ່ນ - ຖ້າມີ)',
    villageTaglinePlaceholder: 'ຄຳອະທິບາຍສັ້ນໆ',
    villageDescPlaceholder: 'ລາຍລະອຽດກ່ຽວກັບບ້ານນີ້.',
    createVillageSubmit: 'ບັນທຶກໃສ່ແຜນທີ່',
    villageCountLabel: 'ບ້ານ',
    postsCountLabel: 'ບັນທຶກ',
    clickMapToPick: 'ກົດໃສ່ແຜນທີ່ເພື່ອກຳນົດຕຳແໜ່ງບ້ານ',
    confirmPinLocation: 'ຢືນຢັນຕຳແໜ່ງ',
    expandSearch: 'ຄົ້ນຫາບ້ານ',
    collapseSearch: 'ປິດ',
    relations: {
      native: 'ຄົນບ້ານນີ້',
      resident: 'ອາໄສຢູ່ທີ່ນີ້',
      family: 'ບ້ານພີ່ນ້ອງ',
      visitor: 'ເຄີຍໄປຢ້ຽມຢາມ',
    },
    tags: {
      nature: 'ທຳມະຊາດ',
      food: 'ອາຫານ',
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
    welcomeHint: 'ຄົ້ນຫາຕາມເຂດການປົກຄອງ',
    newBadge: 'ເພີ່ມໂດຍຜູ້ໃຊ້',
    loadingDataset: 'ກຳລັງໂຫຼດຂໍ້ມູນ 8,509 ບ້ານ',
    approxGeoNotice: 'ຕຳແໜ່ງສະແດງໂດຍປະມານໃກ້ໃຈກາງເມືອງ',
    officialCodeLabel: 'ລະຫັດບ້ານ',
    searchMatchesHint: 'ລາຍການ',
    publicMediaTitle: 'ຮູບພາບ ແລະ ຂໍ້ມູນສາທາລະນະໃກ້ຄຽງ',
    publicMediaLoading: 'ກຳລັງດຶງຂໍ້ມູນໃກ້ຄຽງ...',
    publicMediaEmpty: 'ຍັງບໍ່ພົບຮູບພາບສາທາລະນະພາຍໃນລັດສະໝີ 10 ກມ.',
    nearbyWikiTitle: 'ບົດຄວາມ Wikipedia ໃກ້ຄຽງ',
    readOnWikipedia: 'Wikipedia',
    photoCreditPrefix: 'ຮູບ',
    nearbyPhotosHint: 'ກົດເພື່ອສະແດງດ້ານເທິງ',
    lddSectionTitle: 'ຂ່າວ ແລະ ຄູ່ມືຈາກ Lao Daily Digest',
    lddMoreAreaNews: 'ອ່ານບົດຄວາມເພີ່ມເຕີມ',
    lddGuidesLabel: 'ຄູ່ມືທີ່ກ່ຽວຂ້ອງ',
    openFullBanDai: 'ເປີດໃນ Ban Dai?',
  },
  en: {
    appSubtitle: 'Laos Village Archive',
    searchPlaceholder: 'Search by village, district, or code',
    provinceLabel: 'Province (Khwaeng)',
    districtLabel: 'District (Muang)',
    villageLabel: 'Village (Ban)',
    selectProvince: 'Select province (18)',
    selectDistrict: 'Select district',
    selectVillage: 'Select village',
    selectProvinceOrDistrictFirst: 'Select a district first',
    allProvinces: 'All of Laos',
    featuredTitle: 'Notable Villages',
    findVillageCta: 'Show on map',
    resetView: 'Full Laos view',
    mapStyleStreet: 'Map',
    mapStyleSatellite: 'Satellite',
    yourVillageBanner: 'Village Profile',
    aboutVillage: 'Overview',
    communityPosts: 'Community Notes & Photos',
    noPostsYet: 'No entries yet. Add local context or a photograph for this village.',
    addPostButton: 'Add note or photo',
    addVillageButton: 'Add village',
    shareButton: 'Copy link',
    copiedLink: 'Village link copied',
    postModalTitle: 'Add Village Entry',
    authorNameLabel: 'Name',
    authorNamePlaceholder: 'e.g., Somchai / Sakura',
    relationLabel: 'Connection to village',
    photoLabel: 'Photo (optional)',
    photoUploadHint: 'Select photo from device',
    photoOrPreset: 'Sample landscapes',
    tagsLabel: 'Categories',
    storyLabel: 'Village notes & local details',
    storyPlaceholder: 'Local dishes, landmarks, festivals, or access notes.',
    submitPost: 'Save entry',
    cancel: 'Cancel',
    addVillageTitle: 'Register a Village',
    addVillageSubtitle: 'Add a missing village at the selected coordinates',
    pickLocationHint: 'Click on the map to set the village location',
    pickedCoords: 'Coordinates',
    villageNameLo: 'Village name (Lao script, e.g., ບ້ານ...)',
    villageNameEn: 'Village name (English / Romanized)',
    villageNameJa: 'Village name (Japanese, optional)',
    villageTaglinePlaceholder: 'Short summary',
    villageDescPlaceholder: 'Brief overview of the village.',
    createVillageSubmit: 'Register village',
    villageCountLabel: 'Villages',
    postsCountLabel: 'Notes',
    clickMapToPick: 'Click on the map to place the village pin',
    confirmPinLocation: 'Confirm location',
    expandSearch: 'Search villages',
    collapseSearch: 'Close',
    relations: {
      native: 'Native',
      resident: 'Resident',
      family: 'Family village',
      visitor: 'Visitor',
    },
    tags: {
      nature: 'Nature',
      food: 'Food',
      craft: 'Craft',
      temple: 'Temple & History',
      river: 'River',
      coffee: 'Coffee & Tea',
      festival: 'Festival',
      mountain: 'Highlands',
    },
    provincesUnit: 'provinces',
    districtsUnit: 'districts',
    villagesUnit: 'villages',
    welcomeHint: 'Filter by division',
    newBadge: 'User entry',
    loadingDataset: 'Loading 8,509 Laos villages',
    approxGeoNotice: 'Coordinates approximated near district center',
    officialCodeLabel: 'Code',
    searchMatchesHint: 'matches',
    publicMediaTitle: 'Nearby Public Photos & Wikipedia',
    publicMediaLoading: 'Loading nearby public records...',
    publicMediaEmpty: 'No geotagged public photos within 10 km.',
    nearbyWikiTitle: 'Nearby Wikipedia',
    readOnWikipedia: 'Wikipedia',
    photoCreditPrefix: 'Photo',
    nearbyPhotosHint: 'Select to view above',
    lddSectionTitle: 'Lao Daily Digest Articles & Guides',
    lddMoreAreaNews: 'More area coverage',
    lddGuidesLabel: 'Related Guides',
    openFullBanDai: 'Open full Ban Dai? map',
  },
};
