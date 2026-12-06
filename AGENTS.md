# エージェント向け

Windows 版 LimeChat 用の JScript です。`scripts/` の `.js` だけを、LimeChat の `users\アカウント\scripts` へファイル単位でコピーします。サブフォルダは読まれません。`docs/` は説明で、コピーしません。

## 編集

- 文字コードは UTF-8 BOM、改行は CRLF。`ニコニコ新着_自動.js` だけ BOM が無いので、そのファイルには足さない。
- マッチ結果はローカル変数に取る。`RegExp.$1` は使わない。
- XMLHTTP の ProgID はリストの先頭、`Msxml2.ServerXMLHTTP.6.0` から試す。
- 製作者は `sura(bluesura)`。ヘッダが無いファイルへは、頼まれてから書く。
- 頼まれていない統合、取得先 API の差し替え、ライセンス追加、コミットはしない。

## 確認

スクリプト本体は実行しない。通信、`NicoLog` と `Mahjong` への書き込み、トピック変更、棒読みちゃんの起動を含む。構文は、`function event::` を `function event_` に替えた複製で `node --check` する。

イベントの引数は [docs/LimeChatイベント.md](docs/LimeChatイベント.md) と、そのスクリプトの関数宣言だけを使う。名前しか無いイベントに引数を作らない。

## 崩さない動作

- `キャラ台詞.js` と `北斗の拳台詞.js` は `generateCharacter` などの関数名が同じ。両方有効だと後勝ちになる。片方へまとめない。
- `URLタイトル取得.js` の YouTube は `gdata.youtube.com`、ニコニコ新着の RSS は当時の URL のまま。
- `ニコニコタグ検索.js` はスナップショット検索。読み込み時には呼ばない。結果は 3 件まで。
- 新着の履歴は手動が `NicoLog\niconico.log`、自動が `NicoLog\nico.log`。
- `流行る.js` の notice に `playSound` を戻さない。`sound_file` は未定義。
