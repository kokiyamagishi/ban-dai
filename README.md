# Ban Dai? (ບ້ານໃດ?) — ラオス全土の村マップ

**「Ban Dai?（ラオス語で『どこの村？』）」** は、ラオス国内の全18県・148地区・8,509村を地図上で探索し、みんなで写真や特徴を書き込んで育てていくコミュニティ村図鑑Webアプリです。

## 主な機能
- **ラオス全8,509村を60fpsで探索**: 県（ແຂວງ）→ 地区・郡（ເມືອງ）→ 村（ບ້ານ）の絞り込み検索とフリーワード検索、WebGLクラスタリング表示＆滑らかなズーム演出
- **地図 / 衛星写真の切り替え**: OpenStreetMap と Esri 衛星写真をワンタップで切替
- **3言語対応**: ラオス語（ພາສາລາວ）・日本語・英語
- **パブリック写真＆Wikipedia自動表示**: 全18県26村の実写写真に加え、全8,509村すべてで近隣の Wikimedia Commons ジオタグ写真・Wikipedia記事を自動取得
- **みんなの投稿＆新しい村登録**: 村ごとの写真・特徴投稿、いいね、URLシェア（`?village=...`）、地図上での新しい村ピン登録

## ローカル開発

```bash
npm install
npm run dev
```

ビルド確認:

```bash
npm run build
```

## データ出典・ライセンス
- **行政区画・村データ**: LUIS Laos Administrative Registry (2026) & [Open Admin Data](https://github.com/open-admin-data/laos-administrative-divisions) (CC BY 4.0)
- **地図タイル**: © OpenStreetMap contributors / © Esri, Maxar, Earthstar Geographics
- **公開写真・記事**: Wikimedia Commons (CC0 / CC BY / CC BY-SA / Public Domain) & Wikipedia
