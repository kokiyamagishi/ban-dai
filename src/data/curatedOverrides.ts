import { LocalizedText, PhotoCredit, PublicGalleryPhoto, VillagePost, VillageTag } from '../types';
import { getPresetPhotoById } from './presetPhotos';

export interface CuratedVillageOverride {
  nameJa?: string;
  tagline: LocalizedText;
  description: LocalizedText;
  tags: VillageTag[];
  heroImage: string;
  heroFallback: string;
  heroCredit?: PhotoCredit;
  wikiUrl?: string;
  publicGallery?: PublicGalleryPhoto[];
  featured?: boolean;
  posts: VillagePost[];
}

// Verified public Wikimedia Commons photography (CC0 / CC BY / CC BY-SA / Public Domain)
// & encyclopedic facts spanning all 18 provinces of Laos PDR.
export const CURATED_OVERRIDES: Record<string, CuratedVillageOverride> = {
  "0103014": {
    "nameJa": "バーン・タート・ルアン（中）",
    "tagline": {
      "lo": "ບ້ານທີ່ມີພະທາດຫຼວງສີທອງ ສັນຍະລັກຂອງຊາດລາວ",
      "en": "Home of Golden Pha That Luang (1566), national symbol of Laos",
      "ja": "1566年建立・ラオスの象徴「タート・ルアン」が輝く村"
    },
    "description": {
      "lo": "ບ້ານທາດຫຼວງຕັ້ງຢູ່ໃຈກາງນະຄອນຫຼວງວຽງຈັນ ອ້ອມຮອບພະທາດຫຼວງສູງ 45 ແມັດ ທີ່ສ້າງຂຶ້ນໃນສະໄໝພະເຈົ້າໄຊເສດຖາທິລາດ ປີ 1566. ທຸກໆເດືອນພະຈິກມີບຸນນະມັດສະການພະທາດຫຼວງຢ່າງຍິ່ງໃຫຍ່.",
      "en": "Centered on the 45-meter gold-covered stupa built in 1566 by King Setthathirath, Ban That Luang hosts Laos’ grandest national Buddhist festival every November.",
      "ja": "セーターティラート王が1566年に建立した高さ45mの黄金仏塔「タート・ルアン」を擁する村。毎年11月のタート・ルアン祭りでは国中から参拝客が集い、幻想的なろうそく行列が行われます。"
    },
    "tags": [
      "temple",
      "festival",
      "food"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Pha_That_Luang%2C_July_2023.jpg/960px-Pha_That_Luang%2C_July_2023.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "Coalfruit1012",
      "license": "CC0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pha_That_Luang,_July_2023.jpg"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Pha_That_Luang",
    "publicGallery": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Wat_Si_Saket_in_its_paved_courtyard_Vientiane_Laos.jpg/960px-Wat_Si_Saket_in_its_paved_courtyard_Vientiane_Laos.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "credit": {
          "author": "Basile Morin",
          "license": "CC BY-SA 4.0",
          "sourceUrl": "https://commons.wikimedia.org/wiki/File:Wat_Si_Saket_in_its_paved_courtyard_Vientiane_Laos.jpg"
        }
      }
    ],
    "featured": true,
    "posts": [
      {
        "id": "p-tl-1",
        "authorName": "Khamla (ຄຳຫຼ້າ)",
        "relation": "native",
        "text": "夕方5時ごろに西日がタート・ルアンに当たると、本当にまぶしいくらい金色に輝きます！お祭りの時期の屋台の焼き鳥とカオニャオ（もち米）も最高です。",
        "tags": [
          "temple",
          "festival"
        ],
        "likes": 24,
        "createdAt": "2026-10-18"
      },
      {
        "id": "p-tl-2",
        "authorName": "Kenji",
        "relation": "visitor",
        "text": "朝早く行くと、地元の方々が静かにお祈りしていてとても穏やかな空気でした。周囲の市場で飲んだ搾りたてサトウキビジュースが忘れられません。",
        "tags": [
          "temple",
          "food"
        ],
        "likes": 11,
        "createdAt": "2026-11-02"
      }
    ]
  ,
    "heroFallback": getPresetPhotoById("golden-temple")
  },
  "0101024": {
    "nameJa": "バーン・アヌ",
    "tagline": {
      "lo": "ຕະຫຼາດແລງທີ່ເຕັມໄປດ້ວຍອາຫານລາວແຊບໆ ໃກ້ແຄມຂອງ",
      "en": "Beloved evening food market near the Mekong promenade",
      "ja": "ローカル屋台と笑顔が集まるビエンチャン随一のグルメ村"
    },
    "description": {
      "lo": "ຍາມແລງບ້ານອານຸຈະຄຶກຄື້ນດ້ວຍຕະຫຼາດອາຫານ ມີທັງປີ້ງຊີ້ນ, ຕຳໝາກຫຸ່ງ, ຂະໜົມລາວ ແລະ ນ້ຳປັ່ນໝາກໄມ້ສົດ ໃກ້ແຄມແມ່ນ້ຳຂອງ.",
      "en": "Steps from the Mekong sunset promenade, Ban Anou turns every evening into Vientiane’s liveliest open-air food street with grilled skewers, papaya salad, and traditional Lao desserts.",
      "ja": "夕方になると通りいっぱいに屋台が並び、タムマークフン（パパイヤサラダ）や焼き魚、伝統菓子カノムが楽しめる地元の台所。メコン川沿いの夕涼みと合わせて楽しめます。"
    },
    "tags": [
      "food",
      "festival",
      "river"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Mekong_in_Vientiane_4.jpg/960px-Mekong_in_Vientiane_4.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "Christophe95",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mekong_in_Vientiane_4.jpg"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Vientiane",
    "publicGallery": [],
    "featured": false,
    "posts": [
      {
        "id": "p-an-1",
        "authorName": "Noy (ນ້ອຍ)",
        "relation": "resident",
        "text": "ຕະຫຼາດແລງບ້ານອານຸ ມີເຂົ້າຈີ່ປາເຕ້ ແລະ ປີ້ງໄກ່ແຊບຫຼາຍ! ແນະນຳໃຫ້ມາປະມານ 6 ໂມງແລງ.",
        "tags": [
          "food"
        ],
        "likes": 18,
        "createdAt": "2026-11-10"
      }
    ]
  ,
    "heroFallback": getPresetPhotoById("mekong-sunset")
  },
  "0104018": {
    "nameJa": "バーン・ソークパールアン",
    "tagline": {
      "lo": "ວັດປ່າທີ່ງຽບສະຫງົບ ແລະ ອົບຢາສະໝຸນໄພພື້ນເມືອງລາວ",
      "en": "Shady forest monastery & traditional Lao herbal steam sauna",
      "ja": "静かな森のお寺と伝統薬草サウナで知られる癒やしの村"
    },
    "description": {
      "lo": "ບ້ານໃນເມືອງສີສັດຕະນາກ ທີ່ມີຊື່ສຽງດ້ານວັດໂສກປ່າຫຼວງ, ການນັ່ງສະມາທິ ແລະ ອົບຢາສະໝຸນໄພພື້ນເມືອງ.",
      "en": "Tucked under leafy trees in Sisattanak, Ban Sokpaluang is beloved for its peaceful forest wat, weekend meditation sessions, and fragrant lemongrass herbal sauna.",
      "ja": "緑豊かな森のお寺「ワット・ソークパールアン」を中心に広がる静かな村。レモングラスなどの薬草を使った伝統的なラオス式サウナは地元の人にも旅人にも大人気です。"
    },
    "tags": [
      "temple",
      "nature"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Wat_Si_Saket_in_its_paved_courtyard_Vientiane_Laos.jpg/960px-Wat_Si_Saket_in_its_paved_courtyard_Vientiane_Laos.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "Basile Morin",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Wat_Si_Saket_in_its_paved_courtyard_Vientiane_Laos.jpg"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Wat_Si_Saket",
    "publicGallery": [],
    "featured": false,
    "posts": []
  ,
    "heroFallback": getPresetPhotoById("golden-temple")
  },
  "0107048": {
    "nameJa": "バーン・シエンクワン（ブッダパーク）",
    "tagline": {
      "lo": "ສວນວັດທະນະທຳຊຽງຄວນ ແຄມແມ່ນ້ຳຂອງ ມີຮູບປັ້ນກວ່າ 200 ອົງ",
      "en": "Mekong riverside village home to the 1958 Buddha Park (200+ statues)",
      "ja": "メコン川沿いに200体以上の仏像公園が広がる村"
    },
    "description": {
      "lo": "ຕັ້ງຢູ່ຫ່າງຈາກໃຈກາງວຽງຈັນ 25 ກິໂລແມັດ ມີສວນຊຽງຄວນທີ່ສ້າງຂຶ້ນໃນປີ 1958 ເຕັມໄປດ້ວຍຮູບປັ້ນພຸດທະສາສະໜາ ແລະ ຮິນດູ.",
      "en": "Located 25 km southeast of downtown along the Mekong, Ban Xieng Khuan is renowned for Wat Xieng Khuan (Buddha Park), created in 1958 with over 200 monumental Buddhist and Hindu sculptures.",
      "ja": "ビエンチャンからメコン川沿いに25km東へ進んだ村。1958年に造られた「ワット・シエンクワン（ブッダパーク）」には、全長40mの涅槃仏など200体以上の個性的な像が並びます。"
    },
    "tags": [
      "temple",
      "river"
    ],
    "heroImage": "https://upload.wikimedia.org/wikipedia/commons/5/58/Buddha_Park.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "heroCredit": {
      "author": "Dezwitser",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Buddha_Park.jpg"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Buddha_Park",
    "publicGallery": [],
    "featured": false,
    "posts": []
  ,
    "heroFallback": getPresetPhotoById("golden-temple")
  },
  "0201001": {
    "nameJa": "バーン・セウチャイ（ポンサーリー）",
    "tagline": {
      "lo": "ດິນແດນແຫ່ງທະເລໝອກ ແລະ ຕົ້ນຊາປ່າບູຮານ ພາກເໜືອສຸດຂອງລາວ",
      "en": "Cloud-ringed highland district famed for 400-year-old ancient tea trees",
      "ja": "雲海と樹齢400年の古茶樹が息づくラオス最北端ポンサーリーの村"
    },
    "description": {
      "lo": "ແຂວງຜົ້ງສາລີຢູ່ສູງກວ່າລະດັບນ້ຳທະເລປະມານ 1,400 ແມັດ ອາກາດເຢັນສະບາຍຕະຫຼອດປີ ແລະ ມີຊື່ສຽງດ້ານຊາບູຮານ ແລະ ຫຼາກຫຼາຍຊົນເຜົ່າ.",
      "en": "Perched around 1,400 m elevation in Laos’ northernmost mountains, Phongsaly villages are famous for misty ridgelines, diverse highland ethnic cultures, and rare organic green tea.",
      "ja": "標高約1,400mの山稜に抱かれた最北端エリア。朝晩は雲海が広がり、樹齢数百年を誇る野生の古茶樹から作られる香り高いお茶と多民族文化が魅力です。"
    },
    "tags": [
      "mountain",
      "coffee",
      "nature"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Phongsali1.jpg/960px-Phongsali1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "Stefan Auth",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Phongsali1.jpg"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Phongsali",
    "publicGallery": [],
    "featured": false,
    "posts": []
  ,
    "heroFallback": getPresetPhotoById("coffee-plateau")
  },
  "0301072": {
    "nameJa": "バーン・ナムディー",
    "tagline": {
      "lo": "ບ້ານຊົນເຜົ່າແລນແຕນ ຜະລິດເຈ້ຍໄມ້ໄຜ່ ແລະ ນ້ຳຕົກນ້ຳດີ",
      "en": "Lanten ethnic village known for handmade bamboo paper & waterfall",
      "ja": "ランテン族の伝統的な竹紙づくりと滝が魅力の北部の村"
    },
    "description": {
      "lo": "ບ້ານຊົນເຜົ່າແລນແຕນໃກ້ຕົວເມືອງຫຼວງນ້ຳທາ ທີ່ຍັງຮັກສາວິທີເຮັດເຈ້ຍຈາກໄມ້ໄຜ່, ການຍ້ອມຜ້າສີຄາມທຳມະຊາດ ແລະ ມີນ້ຳຕົກຕາດນ້ຳດີທີ່ສວຍງາມ.",
      "en": "Just 6 km northeast of Luang Namtha, the Lanten community of Ban Nam Dee preserves centuries-old bamboo papermaking and natural indigo dyeing right beside Nam Dee Waterfall.",
      "ja": "ルアンナムター郊外にあるランテン族の村。藍染めの伝統衣装や竹から作る手漉き紙の工房が今も息づき、村の奥には爽やかなナムディー滝があります。"
    },
    "tags": [
      "craft",
      "nature"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Luang_Namtha-Lanten-Dorf_Nham_Dy-04-gje.jpg/960px-Luang_Namtha-Lanten-Dorf_Nham_Dy-04-gje.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "Gerd Eichmann",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Luang_Namtha-Lanten-Dorf_Nham_Dy-04-gje.jpg"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Luang_Namtha",
    "publicGallery": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Luang_Namtha_Stupa.jpg/960px-Luang_Namtha_Stupa.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "credit": {
          "author": "Sainamtha",
          "license": "CC BY-SA 3.0",
          "sourceUrl": "https://commons.wikimedia.org/wiki/File:Luang_Namtha_Stupa.jpg"
        }
      }
    ],
    "featured": false,
    "posts": []
  ,
    "heroFallback": getPresetPhotoById("waterfall-forest")
  },
  "0401001": {
    "nameJa": "バーン・パーサック（ムアンサイ）",
    "tagline": {
      "lo": "ໃຈກາງເມືອງໄຊ ແຂວງອຸດົມໄຊ ປະຕູສູ່ພູຜາ ແລະ ນ້ຳຕົກນ້ຳກັດ",
      "en": "Northern crossroads in Oudomxay surrounded by misty mountains",
      "ja": "ラオス北部の要衝・山並みと仏塔に抱かれたウドムサイの村"
    },
    "description": {
      "lo": "ຕັ້ງຢູ່ໃຈກາງເມືອງໄຊ ມີພະທາດພູທາດເທິງພູສູງທີ່ຊົມວິວຕົວເມືອງໄດ້ຮອບທິດ ແລະ ເປັນທາງຜ່ານສູ່ນ້ຳຕົກຕາດນ້ຳກັດຍໍລະປ່າ.",
      "en": "Set in the forested basin of Muang Xay beneath the hilltop Phu That stupa, this central Oudomxay village connects northern mountain trails and the Nam Kat forest reserve.",
      "ja": "ウドムサイ県の中心ムアンサイに広がる村。街を見渡すプー・タート丘の仏塔や、原生林の吊り橋で有名なナムカット滝への拠点となっています。"
    },
    "tags": [
      "mountain",
      "nature",
      "temple"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Oudomxay.JPG/960px-Oudomxay.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "Luisah",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Oudomxay.JPG"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Muang_Xay",
    "publicGallery": [],
    "featured": false,
    "posts": []
  ,
    "heroFallback": getPresetPhotoById("karst-valley")
  },
  "0501001": {
    "nameJa": "バーン・ナムニョン（フアイサーイ）",
    "tagline": {
      "lo": "ປະຕູສູ່ແມ່ນ້ຳຂອງພາກເໜືອ ແລະ ປ່າສະຫງວນບໍ່ແກ້ວ",
      "en": "Mekong river gateway in Bokeo & departure point for slow boats",
      "ja": "メコン川スローボートが旅立つボケオ県フアイサーイの村"
    },
    "description": {
      "lo": "ຕັ້ງຢູ່ເມືອງຫ້ວຍຊາຍ ແຄມແມ່ນ້ຳຂອງ ເປັນຈຸດເລີ່ມຕົ້ນການລ່ອງເຮືອຊ້າໄປຫຼວງພະບາງ ແລະ ທ່ຽວປ່າສະຫງວນນ້ຳກ່ານ.",
      "en": "Overlooking the upper Mekong in Houayxay district, this Bokeo community sits near the historic slow-boat pier to Luang Prabang and the gibbon-rich Nam Kan forest.",
      "ja": "メコン川北部の玄関口フアイサーイ地区の村。ルアンパバーンへ向かう2日間の木造スローボート旅や、テナガザルが暮らすボケオ自然保護区への拠点です。"
    },
    "tags": [
      "river",
      "nature"
    ],
    "heroImage": "https://upload.wikimedia.org/wikipedia/commons/4/4d/Bokeo_HuayXai5_tango7174.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "heroCredit": {
      "author": "Tango7174",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bokeo_HuayXai5_tango7174.jpg"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Houayxay",
    "publicGallery": [],
    "featured": false,
    "posts": []
  ,
    "heroFallback": getPresetPhotoById("mekong-sunset")
  },
  "0601001": {
    "nameJa": "バーン・シェントーン",
    "tagline": {
      "lo": "ປາຍແຫຼມແມ່ນ້ຳຂອງ-ນ້ຳຄານ ແລະ ວັດຊຽງທອງ (ສ້າງປີ 1560)",
      "en": "UNESCO peninsula tip where Nam Khan meets Mekong & Wat Xieng Thong (1560)",
      "ja": "1560年創建のワット・シェントーンが佇む世界遺産・古都の宝石"
    },
    "description": {
      "lo": "ບ້ານປະຫວັດສາດໃນເມືອງມໍລະດົກໂລກຫຼວງພະບາງ ທີ່ມີວັດຊຽງທອງ ອາຍຸກວ່າ 460 ປີ ພ້ອມທິວທັດຈຸດບັນຈົບສອງແມ່ນ້ຳ ແລະ ການຕັກບາດຍາມເຊົ້າ.",
      "en": "At the tip of UNESCO-listed Luang Prabang peninsula, Ban Xieng Thong is famed for its 1560 royal temple with sweeping tiered roofs, glass-mosaic Tree of Life, and dawn almsgiving.",
      "ja": "世界遺産ルアンパバーン半島の先端に位置する歴史ある村。1560年建立のワット・シェントーンの優美な屋根と「生命の樹」モザイク、早朝の静かな托鉢が訪れる人を魅了します。"
    },
    "tags": [
      "temple",
      "river",
      "craft"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Temple_Wat_Xieng_Thong_-_Luang_Prabang_-_Laos.jpg/960px-Temple_Wat_Xieng_Thong_-_Luang_Prabang_-_Laos.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "Basile Morin",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Temple_Wat_Xieng_Thong_-_Luang_Prabang_-_Laos.jpg"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Wat_Xieng_Thong",
    "publicGallery": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/The_river_of_Kuang_si_waterfalls.jpg/960px-The_river_of_Kuang_si_waterfalls.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "credit": {
          "author": "NruasPaoYPP",
          "license": "CC BY-SA 4.0",
          "sourceUrl": "https://commons.wikimedia.org/wiki/File:The_river_of_Kuang_si_waterfalls.jpg"
        }
      }
    ],
    "featured": true,
    "posts": [
      {
        "id": "p-xt-1",
        "authorName": "Soudaphone (ສຸດາພອນ)",
        "relation": "native",
        "text": "乾季の朝、ナムカーン川に竹の橋がかかると「今年もこの季節が来たな」と感じます。ワット・シェントーン裏の川辺で飲むラオコーヒーが一番好きです。",
        "tags": [
          "river",
          "temple"
        ],
        "likes": 31,
        "createdAt": "2026-10-29"
      }
    ]
  ,
    "heroFallback": getPresetPhotoById("golden-temple")
  },
  "0601017": {
    "nameJa": "バーン・パーノム",
    "tagline": {
      "lo": "ບ້ານຫັດຖະກຳຕ່ຳຫູກໄທລື້ ທີ່ສືບທອດມາຫຼາຍຮ້ອຍປີ",
      "en": "Historic Tai Lue hand-weaving village along the Nam Khan River",
      "ja": "王室にも献上された伝統織物が息づくタイ・ルー族の村"
    },
    "description": {
      "lo": "ບ້ານຜານົມຢູ່ຫ່າງຈາກຕົວເມືອງຫຼວງພະບາງ 4 ກິໂລແມັດ ມີຊື່ສຽງໃນການຕ່ຳແພຝ້າຍ ແລະ ແພໄໝດ້ວຍມື ທີ່ເຄີຍຕ່ຳຖວາຍລາຊະວົງໃນອະດີດ.",
      "en": "Just 4 km east of Luang Prabang along the Nam Khan, Ban Phanom is celebrated across Laos for its Tai Lue artisans who weave intricate cotton and silk textiles on traditional wooden looms.",
      "ja": "ルアンパバーンからナムカーン川沿いに4km。かつて王室に織物を献上していたタイ・ルー族の村で、今も高床式住居の下からリズミカルな機織りの音が響きます。"
    },
    "tags": [
      "craft",
      "river"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Ban_Phanom-Weberei-04-gje.jpg/960px-Ban_Phanom-Weberei-04-gje.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "Gerd Eichmann",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ban_Phanom-Weberei-04-gje.jpg"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Luang_Prabang",
    "publicGallery": [],
    "featured": true,
    "posts": [
      {
        "id": "p-pn-1",
        "authorName": "Mina",
        "relation": "visitor",
        "text": "おばあちゃんが木製の織り機で鮮やかなシルクを織っている姿に見入ってしまいました。天然染料で染めたストールは今でも宝物です。",
        "tags": [
          "craft"
        ],
        "likes": 15,
        "createdAt": "2026-11-05"
      }
    ]
  ,
    "heroFallback": getPresetPhotoById("lao-weaving")
  },
  "0606085": {
    "nameJa": "バーン・ムアンゴイ",
    "tagline": {
      "lo": "ບ້ານງຽບສະຫງົບແຄມນ້ຳອູ ທ່າມກາງພູຫີນປູນສູງຊັນ",
      "en": "Serene Nam Ou riverside village framed by towering limestone peaks",
      "ja": "ナムウー川と切り立つ石灰岩の山に抱かれた桃源郷の村"
    },
    "description": {
      "lo": "ບ້ານທ່ອງທ່ຽວທຳມະຊາດແຄມລຳນ້ຳອູ ທີ່ເດີນທາງດ້ວຍເຮືອຈາກໜອງຂຽວ ມີຖ້ຳ, ທົ່ງນາສີຂຽວ ແລະ ຈຸດຊົມວິວພະນ້ອຍທີ່ສວຍງາມ.",
      "en": "Accessible by scenic boat up the emerald Nam Ou River from Nong Khiaw, Muang Ngoi Neua is ringed by dramatic limestone cliffs, caves, rice fields, and morning clouds.",
      "ja": "ノーンキャウからナムウー川を舟で遡って辿り着く静かな村。朝霧に包まれた石灰岩の絶壁とパノイ展望台からの絶景は、旅人たちが「ラオスの桃源郷」と呼ぶほどです。"
    },
    "tags": [
      "mountain",
      "river",
      "nature"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/MuangNgoiNeuaView.JPG/960px-MuangNgoiNeuaView.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "Mattun0211",
      "license": "CC0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:MuangNgoiNeuaView.JPG"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Muang_Ngoi_Neua",
    "publicGallery": [],
    "featured": true,
    "posts": [
      {
        "id": "p-mn-1",
        "authorName": "Bounmy (ບຸນມີ)",
        "relation": "family",
        "text": "ປີນຂຶ້ນຈຸດຊົມວິວພະນ້ອຍຕອນເຊົ້າ ຈະເຫັນທະເລໝອກປົກຄຸມທົ່ວບ້ານ ງາມຄືຮູບແຕ້ມເລີຍ!",
        "tags": [
          "mountain",
          "nature"
        ],
        "likes": 27,
        "createdAt": "2026-11-14"
      }
    ]
  ,
    "heroFallback": getPresetPhotoById("karst-valley")
  },
  "0704001": {
    "nameJa": "バーン・バック（ビエンサイ）",
    "tagline": {
      "lo": "ຮ່ອມພູຫີນປູນປະຫວັດສາດ ແລະ ຖ້ຳວຽງໄຊ ແຂວງຫົວພັນ",
      "en": "Historic limestone karst valley of the Viengxay Caves in Huaphanh",
      "ja": "壮大な石灰岩の洞窟群が現代史を物語るフアパン県ビエンサイの村"
    },
    "description": {
      "lo": "ເມືອງວຽງໄຊມີຖ້ຳທຳມະຊາດຫຼາຍກວ່າ 480 ແຫ່ງ ທີ່ເປັນສູນກາງປະຫວັດສາດອັນສຳຄັນ ພ້ອມທິວທັດພູຜາ ແລະ ໜອງນ້ຳທີ່ສວຍງາມ.",
      "en": "Set in a striking valley of over 480 limestone caves in eastern Huaphanh, Viengxay preserves vital sites of modern Lao history amid tranquil mountain scenery.",
      "ja": "480以上の石灰岩洞窟が点在する歴史の舞台・ビエンサイ地区の村。現在は静かな湖と緑の山壁に囲まれ、涼しく穏やかな空気が流れています。"
    },
    "tags": [
      "mountain",
      "nature",
      "temple"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Grotte_de_spectacle.JPG/960px-Grotte_de_spectacle.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "GuillaumeG",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Grotte_de_spectacle.JPG"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Viengxay_Caves",
    "publicGallery": [],
    "featured": false,
    "posts": []
  ,
    "heroFallback": getPresetPhotoById("karst-valley")
  },
  "0801001": {
    "nameJa": "バーン・シームアン（サイニャブーリー）",
    "tagline": {
      "lo": "ດິນແດນແຫ່ງຊ້າງລາວ ແລະ ບຸນຊ້າງປະຈຳປີ ແຂວງໄຊຍະບູລີ",
      "en": "Heartland of Laos’ Elephant Festival west of the Mekong",
      "ja": "ラオスの誇り「象祭り」が開かれるサイニャブーリーの中心の村"
    },
    "description": {
      "lo": "ແຂວງໄຊຍະບູລີເປັນແຂວງທີ່ມີຊ້າງຫຼາຍທີ່ສຸດໃນລາວ ແລະ ຈັດງານບຸນຊ້າງປະຈຳປີໃນທຸກໆເດືອນກຸມພາ ເພື່ອອະນຸລັກຊ້າງລາວ.",
      "en": "Located in Laos’ foremost province for Asian elephant conservation, Sainyabuli hosts the famous annual Elephant Festival every February celebrating \"Lan Xang\" heritage.",
      "ja": "ラオスで最も多くの象が暮らすサイニャブーリー県の中心地。毎年2月には「百万頭の象の国」の伝統を受け継ぐ盛大な象祭りが開かれます。"
    },
    "tags": [
      "festival",
      "nature",
      "river"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Ferry_berth_Xaignabouri.jpg/960px-Ferry_berth_Xaignabouri.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "Masae",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ferry_berth_Xaignabouri.jpg"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Sainyabuli",
    "publicGallery": [],
    "featured": false,
    "posts": []
  ,
    "heroFallback": getPresetPhotoById("karst-valley")
  },
  "0907001": {
    "nameJa": "バーン・ナーピア（ジャール平原エリア）",
    "tagline": {
      "lo": "ໃກ້ມໍລະດົກໂລກທົ່ງໄຫຫີນ ແລະ ບ້ານຊ່າງຫຼໍ່ບ່ວງນາເພຍ",
      "en": "Cool highland plateau near the UNESCO Plain of Jars & Spoon Village",
      "ja": "世界遺産ジャール平原のほど近く・手仕事のスプーン作りで有名な村"
    },
    "description": {
      "lo": "ຕັ້ງຢູ່ພູພຽງຊຽງຂວາງ ໃກ້ທົ່ງໄຫຫີນອາຍຸກວ່າ 2,000 ປີ ຊາວບ້ານນາເພຍຍັງມີຊື່ສຽງໃນການຫຼໍ່ບ່ວງອາລູມີນຽມດ້ວຍມື.",
      "en": "On the cool Xiengkhouang Plateau near the 2,000-year-old UNESCO megalithic Plain of Jars, Ban Napia artisans hand-cast recycled aluminum into spoons symbolizing peace.",
      "ja": "紀元前からの謎の巨石壺が並ぶ世界遺産「ジャール平原」の近く。戦時の金属片を溶かして手作業でスプーンを生み出す平和のクラフト村としても知られます。"
    },
    "tags": [
      "craft",
      "mountain",
      "temple"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Plainofjars_2.jpg/960px-Plainofjars_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "Wikimedia Commons",
      "license": "CC BY-SA 2.5",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Plainofjars_2.jpg"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Plain_of_Jars",
    "publicGallery": [],
    "featured": false,
    "posts": []
  ,
    "heroFallback": getPresetPhotoById("karst-valley")
  },
  "1005042": {
    "nameJa": "バーン・ナートーン（バンビエン）",
    "tagline": {
      "lo": "ບ້ານທົ່ງນາສີຂຽວ ແລະ ພູຫີນປູນສູງຊັນ ໃກ້ບລູລາກູນ ວັງວຽງ",
      "en": "Scenic rice paddies & towering karst cliffs near Vang Vieng Blue Lagoon",
      "ja": "切り立つ奇岩と黄金の田んぼに抱かれたバンビエン郊外の村"
    },
    "description": {
      "lo": "ບ້ານຊົນນະບົດທີ່ສວຍງາມຢູ່ຝັ່ງຕາເວັນຕົກຂອງນ້ຳຊອງ ໃກ້ຖ້ຳພູຄຳ ແລະ ບລູລາກູນ ອ້ອມຮອບດ້ວຍທົ່ງນາ ແລະ ພູຜາຫີນປູນ.",
      "en": "West of the Nam Song River in Vang Vieng, Ban Nathong sits among lush rice paddies, turquoise karst springs (Blue Lagoon), and sheer limestone towers.",
      "ja": "ナムソン川の西岸、ブルーラグーンやタム・プーカム洞窟のほど近くに広がる田園の村。切り立つカルスト岩山と水田の風景はまさにラオスを象徴する絶景です。"
    },
    "tags": [
      "mountain",
      "nature",
      "river"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/VientianeProvince_VangVieng9_tango7174.jpg/960px-VientianeProvince_VangVieng9_tango7174.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "Tango7174",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:VientianeProvince_VangVieng9_tango7174.jpg"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Vang_Vieng",
    "publicGallery": [],
    "featured": true,
    "posts": []
  ,
    "heroFallback": getPresetPhotoById("karst-valley")
  },
  "1101001": {
    "nameJa": "バーン・パークサンタイ",
    "tagline": {
      "lo": "ຈຸດບັນຈົບນ້ຳຊັນ ແລະ ແມ່ນ້ຳຂອງ ປະຕູສູ່ພາກກາງຂອງລາວ",
      "en": "Mekong & Nam Xan river confluence along Highway 13 in Borikhamxay",
      "ja": "ナムサン川とメコン川が合流するボリカムサイ県パークサンの村"
    },
    "description": {
      "lo": "ເມືອງປາກຊັນເປັນເມືອງເອກຂອງແຂວງບໍລິຄຳໄຊ ຕັ້ງຢູ່ແຄມແມ່ນ້ຳຂອງ ແລະ ເສັ້ນທາງເລກທີ 13 ໃຕ້ ທີ່ອຸດົມສົມບູນດ້ວຍປາແມ່ນ້ຳ.",
      "en": "Capital of Borikhamxay province where the Nam Xan meets the Mekong, Pakxan is a welcoming riverside town along Laos’ main north-south Highway 13.",
      "ja": "国道13号線沿い、ナムサン川がメコン川に注ぐボリカムサイ県の県都。豊かな川魚料理と穏やかな川辺の暮らしが魅力です。"
    },
    "tags": [
      "river",
      "food"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/NR13S%2C_Laos.jpg/960px-NR13S%2C_Laos.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "Phó Nháy",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:NR13S,_Laos.jpg"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Pakxan",
    "publicGallery": [],
    "featured": false,
    "posts": []
  ,
    "heroFallback": getPresetPhotoById("mekong-sunset")
  },
  "1207044": {
    "nameJa": "バーン・ナターン（コンロー洞窟の奥）",
    "tagline": {
      "lo": "ບ້ານລັບໃນຮ່ອມພູມໍລະກົດ ຫຼັງລອດຖ້ຳກອງລໍ 7.5 ກິໂລແມັດ",
      "en": "Hidden karst valley village just beyond the 7.5 km Tham Kong Lo Cave",
      "ja": "全長7.5kmのコンロー洞窟を舟で抜けた先に現れる秘境の村"
    },
    "description": {
      "lo": "ເມື່ອຂີ່ເຮືອລອດຖ້ຳກອງລໍອັນຍິ່ງໃຫຍ່ຍາວ 7.5 ກິໂລແມັດ ຈະພົບກັບບ້ານນາຕານທີ່ອ້ອມຮອບດ້ວຍພູຫີນປູນ ແລະ ທົ່ງນາທີ່ງຽບສະຫງົບ.",
      "en": "Emerging from the 7.5 km subterranean Nam Hinboun river inside Kong Lor Cave reveals Ban Natan—a serene, karst-ringed agricultural valley with warm village homestays.",
      "ja": "石灰岩の山を貫く全長7.5kmの巨大洞窟「コンロー洞窟」を小舟で抜けた先にぱっと広がる隠れ里。切り立つ山壁と素朴な高床式住居が心に残ります。"
    },
    "tags": [
      "nature",
      "mountain",
      "river"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Tham_Kong_Lo_%282%29.JPG/960px-Tham_Kong_Lo_%282%29.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "Alexander Blecher, blecher.info, all 452 pict",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tham_Kong_Lo_(2).JPG"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Tham_Kong_Lo",
    "publicGallery": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Khammouane_Thakhek_VatNabo2_tango7174.jpg/960px-Khammouane_Thakhek_VatNabo2_tango7174.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "credit": {
          "author": "Tango7174",
          "license": "CC BY-SA 4.0",
          "sourceUrl": "https://commons.wikimedia.org/wiki/File:Khammouane_Thakhek_VatNabo2_tango7174.jpg"
        }
      }
    ],
    "featured": true,
    "posts": []
  ,
    "heroFallback": getPresetPhotoById("waterfall-forest")
  },
  "1301040": {
    "nameJa": "バーン・サイヤプーム",
    "tagline": {
      "lo": "ຍ່ານເມືອງເກົ່າສະຫວັນນະເຂດ ແຄມຂອງ ແລະ ປີ້ງໄກ່ທີ່ລືຊື່",
      "en": "Historic Mekong old quarter & colonial architecture of Savannakhet",
      "ja": "レトロな街並みと絶品ピンカイ（炭火焼き鳥）が有名な古都の村"
    },
    "description": {
      "lo": "ບ້ານເກົ່າແກ່ທີ່ມີວັດໄຊຍະພູມ (ສ້າງປີ 1542), ຕຶກສະຖາປັດຕະຍະກຳແບບຝຣັ່ງ-ລາວ ແລະ ອາຫານພື້ນເມືອງທີ່ແຊບທີ່ສຸດ.",
      "en": "Centered around 16th-century Wat Xayaphoum along the Mekong, this atmospheric Savannakhet quarter blends heritage Sino-French shophouses with southern Laos’ famous grilled chicken.",
      "ja": "1542年創建のワット・サイヤプームを中心に、フランス統治時代のレトロな建物が並ぶメコン川沿いの村。サワンナケート名物の炭火焼き鳥「ピンカイ」は必食です。"
    },
    "tags": [
      "food",
      "temple",
      "river"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Savannakhet1.JPG/960px-Savannakhet1.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "Wikimedia Commons",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Savannakhet1.JPG"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Kaysone_Phomvihane_(city)",
    "publicGallery": [],
    "featured": false,
    "posts": []
  ,
    "heroFallback": getPresetPhotoById("mekong-sunset")
  },
  "1407056": {
    "nameJa": "バーン・キエンタートスーン（タートロー滝）",
    "tagline": {
      "lo": "ບ້ານແຄມນ້ຳຕົກຕາດເລາະ ແລະ ຕາດຮັງ ແຂວງສາລະວັນ",
      "en": "Lush riverside village beside the cascading Tad Lo waterfalls",
      "ja": "心地よい滝の水音が響くサーラワン県タートロー周辺の村"
    },
    "description": {
      "lo": "ບ້ານໃກ້ນ້ຳຕົກຕາດເລາະ ແລະ ຕາດຮັງ ໃນເມືອງເລົ່າງາມ ແຂວງສາລະວັນ ທີ່ມີສາຍນ້ຳໃສເຢັນ ແລະ ວິຖີຊີວິດຊຸມຊົນທີ່ລຽບງ່າຍ.",
      "en": "Located on the edge of the Bolaven Plateau in Lao Ngam district, the Tad Lo area is cherished for its multi-tiered cascades, cool swimming pools, and laid-back riverside life.",
      "ja": "ボラベン高原の北縁、タート・ロー滝やタート・ハン滝の水音に包まれて過ごせるのどかな村。夕方になると川辺でくつろぐ村人たちの穏やかな光景に出会えます。"
    },
    "tags": [
      "nature",
      "river",
      "coffee"
    ],
    "heroImage": "https://upload.wikimedia.org/wikipedia/commons/5/5a/Salavan_TadLo3_tango7174.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "heroCredit": {
      "author": "Tango7174",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Salavan_TadLo3_tango7174.jpg"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Salavan_province",
    "publicGallery": [],
    "featured": false,
    "posts": []
  ,
    "heroFallback": getPresetPhotoById("waterfall-forest")
  },
  "1501001": {
    "nameJa": "バーン・ワットルアン（セーコーン）",
    "tagline": {
      "lo": "ແຄມແມ່ນ້ຳເຊກອງ ດິນແດນແຫ່ງຫຼາກຫຼາຍຊົນເຜົ່າ ແລະ ຫັດຖະກຳ",
      "en": "Sekong riverside town gateway to 14 ethnic groups & highland crafts",
      "ja": "多様な民族文化と手織りの伝統が息づくセーコーン川沿いの村"
    },
    "description": {
      "lo": "ແຂວງເຊກອງເປັນໜຶ່ງໃນແຂວງທີ່ມີຄວາມຫຼາກຫຼາຍທາງດ້ານຊົນເຜົ່າຫຼາຍທີ່ສຸດໃນລາວ ພ້ອມທິວທັດແມ່ນ້ຳເຊກອງ ແລະ ພູຜາປ່າໄມ້.",
      "en": "Home to 14 distinct ethnic groups including Katu and Tarieng artisans, Sekong’s riverside center sits along the scenic Sekong River below forested eastern highlands.",
      "ja": "カトゥ族をはじめ14もの民族が共生するセーコーン県の中心地。ビーズを織り込む独創的な手織り布や、雄大なセーコーン川の風景が印象的です。"
    },
    "tags": [
      "river",
      "craft",
      "nature"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Care%2C_FSD%2C_vehicles_cross_the_Sekong_River_on_a_small_ferry_on_a_visit_to_remote_project_sites_east_of_Sekong%2C_Lao_PDR%2C_2009._Photo-_Jim_Holmes_%2810678867866%29.jpg/960px-thumbnail.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "AusAid/Jim Holmes",
      "license": "CC BY 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Care,_FSD,_vehicles_cross_the_Sekong_River_on_a_small_ferry_on_a_visit_to_remote_project_sites_east_of_Sekong,_Lao_PDR,_2009._Photo-_Jim_Holmes_(10678867866).jpg"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Sekong_province",
    "publicGallery": [],
    "featured": false,
    "posts": []
  ,
    "heroFallback": getPresetPhotoById("lao-weaving")
  },
  "1610067": {
    "nameJa": "バーン・ドンデット（シーパンドン）",
    "tagline": {
      "lo": "ເກາະສະຫວັນແຫ່ງສີ່ພັນດອນ ພັກຜ່ອນນອນເປແຄມຂອງ",
      "en": "Car-free Mekong island village in Si Phan Don (4,000 Islands)",
      "ja": "四千の島々・メコン川のハンモックと夕日に癒やされる島の村"
    },
    "description": {
      "lo": "ບ້ານເກາະໃນເຂດສີ່ພັນດອນ ເມືອງໂຂງ ທີ່ບໍ່ມີລົດໃຫຍ່ ມີແຕ່ລົດຖີບ, ທົ່ງນາ, ຂົວລົດໄຟເກົ່າ ແລະ ແສງຕາເວັນຕົກທີ່ງາມທີ່ສຸດໃນພາກໃຕ້.",
      "en": "In Laos’ far south where the Mekong widens up to 14 km into 4,000 islands, car-free Don Det invites cycling past rice paddies, historic French rail bridges, and glowing sunsets.",
      "ja": "メコン川の川幅が最大14kmにも広がる南部「シーパンドン（四千の島）」にある車の走らない島の村。自転車で島を巡り、川辺のハンモックから眺める夕陽は格別です。"
    },
    "tags": [
      "river",
      "nature",
      "food"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Houses_and_guesthouses_on_the_bank_of_Don_Det.jpg/960px-Houses_and_guesthouses_on_the_bank_of_Don_Det.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "Basile Morin",
      "license": "CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Houses_and_guesthouses_on_the_bank_of_Don_Det.jpg"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Don_Det",
    "publicGallery": [],
    "featured": true,
    "posts": [
      {
        "id": "p-dd-1",
        "authorName": "Yuki",
        "relation": "visitor",
        "text": "夕陽がメコン川に沈む時間、島の西側のバンガローから見える空がピンクとオレンジに染まって最高でした。川魚のラープも絶品！",
        "tags": [
          "river",
          "food"
        ],
        "likes": 19,
        "createdAt": "2026-10-25"
      }
    ]
  ,
    "heroFallback": getPresetPhotoById("mekong-sunset")
  },
  "1604001": {
    "nameJa": "バーン・ワットルアン（ボラベン高原）",
    "tagline": {
      "lo": "ບ້ານກາເຟຫອມກຸ່ນ ແລະ ນ້ຳຕົກຕາດຟານ ບົນພູພຽງບໍລະເວນ",
      "en": "Highland Arabica coffee capital & 120m Tad Fane Waterfall on Bolaven Plateau",
      "ja": "香り高いアラビカコーヒーと落差120mの滝を誇るボラベン高原の村"
    },
    "description": {
      "lo": "ຕັ້ງຢູ່ພູພຽງບໍລະເວນ (ສູງ 1,000–1,350 ແມັດ) ອາກາດເຢັນສະບາຍຕະຫຼອດປີ ເປັນແຫຼ່ງປູກກາເຟອາຣາບິກ້າ ແລະ ນ້ຳຕົກຕາດທີ່ສູງທີ່ສຸດໃນລາວ.",
      "en": "Perched at 1,000–1,350 m on fertile volcanic soil, Paksong on the Bolaven Plateau produces Laos’ prized highland Arabica coffee amid cool mist and dramatic twin waterfalls.",
      "ja": "標高1,000〜1,350mの涼しい気候と豊かな火山灰土壌に恵まれたボラベン高原・パークソンの中心。世界的に評価されるラオス産アラビカコーヒーと落差120mのタート・ファーン滝が自慢です。"
    },
    "tags": [
      "coffee",
      "nature",
      "mountain"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Tad_Fane_Waterfall_20251228.jpg/960px-Tad_Fane_Waterfall_20251228.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "Supanut Arunoprayote. Feel free to use a",
      "license": "CC BY 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tad_Fane_Waterfall_20251228.jpg"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Bolaven_Plateau",
    "publicGallery": [
      {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Coffee_plantations_Bolaven_Plateau_01.jpg/960px-Coffee_plantations_Bolaven_Plateau_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "credit": {
          "author": "Christophe95",
          "license": "CC BY-SA 4.0",
          "sourceUrl": "https://commons.wikimedia.org/wiki/File:Coffee_plantations_Bolaven_Plateau_01.jpg"
        }
      }
    ],
    "featured": true,
    "posts": [
      {
        "id": "p-l40-1",
        "authorName": "Seng (ແສງ)",
        "relation": "native",
        "text": "11月〜2月はコーヒーの実が真っ赤に熟れて収穫シーズンです！村の農家で飲むハンドドリップのティピカ種は本当にフルーティーですよ。",
        "tags": [
          "coffee",
          "nature"
        ],
        "likes": 29,
        "createdAt": "2026-11-12"
      }
    ]
  ,
    "heroFallback": getPresetPhotoById("coffee-plateau")
  },
  "1607011": {
    "nameJa": "バーン・ワットトーン（ワット・プー）",
    "tagline": {
      "lo": "ບ້ານແຄມຂອງໃກ້ມໍລະດົກໂລກ ຜາສາດຫີນວັດພູຈຳປາສັກ",
      "en": "Tranquil Mekong village at the foot of UNESCO Vat Phou ruins",
      "ja": "世界遺産ワット・プー遺跡の麓に佇むチャンパーサックの村"
    },
    "description": {
      "lo": "ຕັ້ງຢູ່ເມືອງຈຳປາສັກ ໃກ້ຜາສາດຫີນວັດພູ ມໍລະດົກໂລກແຫ່ງທີສອງຂອງລາວ ທີ່ມີປະຫວັດສາດຍາວນານກວ່າ 1,000 ປີ.",
      "en": "Lined with frangipani trees and wooden villas along a serene bend of the Mekong, Champasak town is the peaceful gateway to the 1,000-year-old Khmer temple complex of Vat Phou.",
      "ja": "アンコール・ワットより古い歴史を持つ世界遺産「ワット・プー」の麓に広がる穏やかなメコン川沿いの村。チャンパーの花が咲く並木道を自転車で巡るのが最高です。"
    },
    "tags": [
      "temple",
      "river"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Champasak%2C_Laos%2C_Wat_Poo_03.jpg/960px-Champasak%2C_Laos%2C_Wat_Poo_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "Mattana",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Champasak,_Laos,_Wat_Poo_03.jpg"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Vat_Phou",
    "publicGallery": [],
    "featured": false,
    "posts": []
  ,
    "heroFallback": getPresetPhotoById("golden-temple")
  },
  "1601005": {
    "nameJa": "バーン・ラックムアン（パークセー）",
    "tagline": {
      "lo": "ໃຈກາງນະຄອນປາກເຊ ຈຸດບັນຈົບເຊໂດນ ແລະ ແມ່ນ້ຳຂອງ",
      "en": "Heart of Pakse where the Xe Don River meets the Mekong",
      "ja": "セー・ドン川とメコン川が交わる南部ラオスの玄関口パークセー"
    },
    "description": {
      "lo": "ໃຈກາງນະຄອນປາກເຊ ແຂວງຈຳປາສັກ ທີ່ມີວັງເກົ່າຈຳປາສັກ, ຄາເຟ່ກາເຟບໍລະເວນ ແລະ ຕະຫຼາດໃຫຍ່ດາວເຮືອງ.",
      "en": "Founded in 1905 at the confluence of the Xe Don and Mekong rivers, Pakse is southern Laos’ lively hub for Bolaven coffee, riverfront sunsets, and gateway trips to 4,000 Islands.",
      "ja": "1905年に建設された南部ラオス最大の拠点。旧チャンパーサック王宮や活気あるダオファン市場、ボラベン高原直送のコーヒーが楽しめるカフェが並びます。"
    },
    "tags": [
      "river",
      "food",
      "coffee"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Champasak_Palace.jpg/960px-Champasak_Palace.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "Adam Carr of English Wikipedia",
      "license": "Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Champasak_Palace.jpg"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Pakse",
    "publicGallery": [],
    "featured": false,
    "posts": []
  ,
    "heroFallback": getPresetPhotoById("mekong-sunset")
  },
  "1702001": {
    "nameJa": "バーン・ムアンマイ（アッタプー）",
    "tagline": {
      "lo": "ບ້ານງຽບສະຫງົບແຄມແມ່ນ້ຳເຊກອງ ໃນດິນແດນອັດຕະປື",
      "en": "Peaceful town inside a scenic loop of the Sekong River in Attapeu",
      "ja": "緩やかに蛇行するセーコーン川に抱かれた最南東アッタプーの村"
    },
    "description": {
      "lo": "ຕັ້ງຢູ່ໃຈກາງເມືອງສາມັກຄີໄຊ ແຂວງອັດຕະປື ອ້ອມຮອບດ້ວຍແມ່ນ້ຳເຊກອງ ແລະ ພູຜາປ່າໄມ້ອັນອຸດົມສົມບູນທາງຕາເວັນອອກສຽງໃຕ້.",
      "en": "Nestled inside a graceful bend of the Sekong River in Laos’ quiet southeastern corner, Samakkhixay is surrounded by forested mountains and welcoming rural villages.",
      "ja": "ラオス最南東部の豊かな自然に包まれ、セーコーン川の蛇行の内側に広がる穏やかな村。手つかずの森林と温かな地元の暮らしが息づいています。"
    },
    "tags": [
      "river",
      "nature"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Attapeu_town.jpg/960px-Attapeu_town.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "BertholdD",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Attapeu_town.jpg"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Attapeu",
    "publicGallery": [],
    "featured": false,
    "posts": []
  ,
    "heroFallback": getPresetPhotoById("mekong-sunset")
  },
  "1801001": {
    "nameJa": "バーン・プーフアサーン（アヌウォン）",
    "tagline": {
      "lo": "ຮ່ອມພູສູງໃກ້ພູເບ້ຍ (2,819 ແມັດ) ຍອດພູສູງທີ່ສຸດໃນລາວ",
      "en": "Mountain village in Xaisomboun near Phou Bia (2,819 m), Laos’ highest peak",
      "ja": "ラオス最高峰プービア山（2,819m）を望むサイソムブーン県の高原の村"
    },
    "description": {
      "lo": "ແຂວງໄຊສົມບູນເປັນແຂວງທີ່ຕັ້ງຢູ່ເຂດພູສູງ ອາກາດໜາວເຢັນ ແລະ ເປັນທີ່ຕັ້ງຂອງພູເບ້ຍ ຍອດພູທີ່ສູງທີ່ສຸດໃນປະເທດລາວ.",
      "en": "Situated in Laos’ youngest province of Xaisomboun near Phou Bia (2,819 m), Anouvong villages enjoy crisp highland air, dramatic ridgelines, and starry skies.",
      "ja": "ラオス最高峰プービア山（標高2,819m）を擁するサイソムブーン県の中心エリア。澄み切った高原の空気と雄大な山並みが広がります。"
    },
    "tags": [
      "mountain",
      "nature"
    ],
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/PhouBia_from_Nam_Ngum_Lake.jpg/960px-PhouBia_from_Nam_Ngum_Lake.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "heroCredit": {
      "author": "Chaoborus",
      "license": "CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:PhouBia_from_Nam_Ngum_Lake.jpg"
    },
    "wikiUrl": "https://en.wikipedia.org/wiki/Phou_Bia",
    "publicGallery": [],
    "featured": false,
    "posts": []
  ,
    "heroFallback": getPresetPhotoById("karst-valley")
  },
};
