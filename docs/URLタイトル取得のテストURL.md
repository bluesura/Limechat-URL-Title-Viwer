# URLタイトル取得のテスト URL

`dev/TestURL.txt` は、`scripts/URLタイトル取得.js` にチャンネルへ貼る例をメモしたものです。行頭は `//` で、スクリプトとしては動きません。取得先へは通信していません。下の「取得する URL」と「解析」は、現行スクリプトの正規表現に各行を通した結果です。

発言から拾うのは、先頭の `sm` / `nm` と数字、または `http` / `https` / `ttp` / `ttps` の URL です。URL はいったん HEAD し、`Content-Type` が text か xml のときだけ GET して本文を解析します。それ以外で `Content-Length` があれば、ファイルサイズを出して本文は取りません。専用の解析は、GET したあとの URL に対してだけ動きます。

## 現行スクリプトでの扱い

| メモ | 貼る文字列 | 取得する URL | 解析 |
|---|---|---|---|
| 動作チェック | `https://skydrive.live.com/?cid=80e5373914330c8a&sc=documents&uc=2&id=80E5373914330C8A%21126` | そのまま | `<title>`。SkyDrive 専用の分岐はない |
| ニコニコ | `http://www.nicovideo.jp/watch/sm16233278` | `http://ext.nicovideo.jp/api/getthumbinfo/sm16233278` | タイトル、再生時間、説明。失敗時は API の `code` |
| アンカー | `http://lunatic284.blog90.fc2.com/blog-entry-9215.html#comment` | 末尾の `#comment` を除いた同じ URL | `<title>`。`#` 以降の英数字は、取得前に必ず除く |
| pixiv | `http://www.pixiv.net/member_illust.php?mode=medium&illust_id=22732377` | そのまま | 作品名、投稿者、`og:description`。合わなければ `<title>` |
| YouTube | `http://www.youtube.com/watch?v=w-vH8orvNSc` | `http://gdata.youtube.com/feeds/api/videos/w-vH8orvNSc` | タイトルと説明。この Data API は終了している |
| 斧 | `http://www1.axfc.net/uploader/N/so/139588` | そのまま | タイトル、投稿者ファイル説明、オリジナルファイルネーム |
| バイナリ | `https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Commons-logo.svg/26px-Commons-logo.svg.png` | そのまま | 専用の解析はない。HEAD が画像なら、長さがあればサイズだけ出す |
| getuploader | `http://u6.getuploader.com/falljohn/download/91/test-Oya-Change.zip` | そのまま | HEAD が HTML なら、タイトルと `meta name="Description"`。zip 本体ならサイズだけになり、この解析には進まない |
| h 抜け | `ttp://www.nicovideo.jp/watch/sm23465892` | `http://ext.nicovideo.jp/api/getthumbinfo/sm23465892` | 上のニコニコと同じ。先頭に `h` を足してから変換する |

`sm16233278` のように、発言の先頭が動画 ID だけのときは、watch の URL を赤で出してから同じ thumbinfo を取ります。上のニコニコの行は `http://` から始まっているので、その赤い URL 表示は出ません。

pixiv、斧、getuploader の正規表現は、当時の HTML に合わせたものです。ページの形が変わっていれば、`<title>` か `No Title` に落ちます。

## 旧版のメモとの差

削除した v1.4.1 の先頭コメントは、ほぼ同じリストでした。違う点は次のとおりです。

- バイナリの例は、この PNG ではなく `http://muvluv-alternative.game-server.cc/cgi-bin/mugen-up/src/up4433.rar` です。
- 文字コード確認用の `analyticsfile.web.fc2.com/test_page/` が 6 件あります。`TestURL.txt` にはありません。
- v1.4.1 は `ttp://` に `h` を足さず、ニコニコと YouTube の専用変換も `http://` だけです。現行は `https` と `ttp` を上の表のとおり扱います。
