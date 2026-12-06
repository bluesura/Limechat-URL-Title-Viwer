# LimeChat のスクリプトイベント

Windows 版 LimeChat（スクリプト機能は 2.25 で追加。配布サイトの最新版は 2.40）の JScript では、`function event::イベント名(...)` を書くと、そのタイミングで呼ばれます。公式の引数一覧はアプリ内のヘルプにあり、ウェブ上には全文が見つかりませんでした。ここには、確認できたことだけを書きます。

`dev/イベントログ.js` は、その公式一覧ではありません。イベントが来たら `log` する探査用スクリプトで、引数を残しているのはチャンネル発言とトピックだけです。名前を書いた関数は、LimeChat が呼ばなければ一度も動きません。そのため、このファイルに名前があることだけでは、そのイベントの存在も引数も確定できません。スクリプトとしては残さず、この文書に移しました。

## このリポジトリで使っているイベント

引数名は、各スクリプトの関数宣言です。宣言に無い引数が渡されても、そのスクリプトは使っていません。

| イベント | 宣言されている引数 | いつ使うか | 使っているファイル |
|---|---|---|---|
| onLoad | なし | スクリプトを有効にしたとき | ニコニコ新着_自動.js、天鳳卓URL.js、棒読みちゃん連携.js |
| onUnload | なし | スクリプトを無効にしたとき | URLタイトル取得.js、ニコニコ新着の手動と自動、天鳳卓URL.js、棒読みちゃん連携.js |
| onConnect | なし | サーバへ接続したとき | 棒読みちゃん連携.js |
| onDisconnect | なし | サーバから切断したとき | 棒読みちゃん連携.js |
| onChannelText | prefix, channel, text | チャンネルへの通常発言 | URLタイトル取得.js ほか、発言に反応するスクリプト |
| onChannelNotice | prefix, channel, text | チャンネルへの notice | 流行る.js、棒読みちゃん連携.js |
| onChannelAction | prefix, channel, text | チャンネルのアクション | 棒読みちゃん連携.js |
| onTalkText | prefix, targetNick, text | 個人宛の通常発言 | 棒読みちゃん連携.js |
| onTalkNotice | prefix, targetNick, text | 個人宛の notice | 棒読みちゃん連携.js |
| onTalkAction | prefix, targetNick, text | 個人宛のアクション | 棒読みちゃん連携.js |
| onJoin | prefix, channel | チャンネルへ入室したとき | クリスマス入室挨拶.js、棒読みちゃん連携.js |
| onPart | prefix, channel, comment | チャンネルを出たとき | 棒読みちゃん連携.js |
| onQuit | prefix, comment | サーバから切断した人がいるとき | 棒読みちゃん連携.js |
| onTopic | prefix, channel, topic | トピックが変わったとき | 天鳳卓URL.js。探査スクリプトも第3引数を topic として記録している |

`prefix.nick` はニックネームです。公開されている解説では、`prefix.address` がホスト名だと書かれています（[きめいる発電所のスクリプト解説](https://w.atwiki.jp/kimeiru/pages/27.html)）。`onChannelText(prefix, channel, text)` の3引数も、同じ解説とこのリポジトリの宣言が一致します。

`onUnload` の大文字小文字は、このリポジトリでは `onUnload` に揃えています。以前の棒読みちゃん連携だけ `onUnLoad` でした。LimeChat が区別するかはヘルプを確認できていません。

## 公開スクリプトで引数が分かっているもの

このリポジトリでは使っていません。

| イベント | 宣言 | 分かっていること | 出典 |
|---|---|---|---|
| onSendingCommand | command, param, context | 自分が出すコマンドの前に呼ばれる。`context.handled = true` でそのコマンドを自分で処理できる | [チャンネルログの URL を開くスクリプト](https://gist.github.com/815658) |
| onLoad | なし | LimeChat のヘルプにある時報の例。`setTimeout` で次の呼び出しを予約している | [ヘルプの引用](https://ten-you-nikki.hatenablog.com/entry/20090116/1232116783) |

`onSendingCommand` は、探査スクリプトにも名前だけあります。引数はそちらには書かれていません。

## 探査スクリプトに名前だけがあるもの

次の関数は `log` するだけで、引数を宣言していません。発火することと、渡される値は未確認です。

| イベント | ログに出していた文字 |
|---|---|
| onNewTalk | t_new |
| onDccChatText | dcc_text |
| onDccSend | dcc_send |
| onDccChat | dcc_chat |
| onKick | kick |
| onNick | nick |
| onMode | mode |
| onInvite | invite |
| onNumericReply | numeric_reply |
| onCtcp | ctcp |
| onCtcpReply | ctcp_reply |
| onModeChange | mode_change |
| onHighlight | highlight |

`onMode` と `onModeChange` は、別のイベントなのか同じものの別名なのか、このファイルからは分かりません。

## 参照

- [LimeChat](http://limechat.net/)（Windows 版。最新版の表示は 2.40、2012-05-09）
- [更新履歴](http://limechat.net/history)（2.25 でスクリプト機能を追加）
- イベントの正式な引数は、インストールした LimeChat のヘルプを見てください。この文書はヘルプの代わりにはなりません。
