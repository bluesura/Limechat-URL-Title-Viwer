/**
 * @author sura(bluesura)
 */

var user_list = [
	// ベルウィックサーガ|
	['user/395630', 'video'],
	// ONI|
	['user/534930', 'video'],
	// victoria-r|
	['user/4869684', 'video'],
	// ライアーゲーム|
	['user/3424138', 'video'],
	// バーランの人|
	['user/3424138', 'video'],
	// 「カルラディア無双」|
	['user/1666205', 'video'],
	// 花火ランド|
	['user/1307175', 'video'],
	// ゆっくりと行く東北自転車の旅|
	['user/309598', 'video'],
	// 遊戯王モンスターカプセル|
	['user/20398792', 'video'],
	// ノットトレジャーハンター|
	['user/20112844', 'video'],
	// ロックマンDASH|
	['user/12834286', 'video'],
	// 月間ランキング|
	['user/430457', 'video'],
	// 【ハローキティといっしょ!ブロッククラッシュ123!!|
	['user/429293', 'video'],
	// FF７　クラウドレベル１０　マテリア縛り|
	['user/8562982', 'video'],
	//ロボットにもハートがある。謎解きADVマシナリウム|せろりん
	['user/15768747', 'video'],
	// エリィのアクション|のす。
	['user/8542639', 'video'],
	// |ぐります
	['user/1350837', 'video'],
	//P3FES|青々
	['user/204317', 'video'],
	// 統一パ|ぴそ
	['user/8397360', 'video'],
	//【Wizardry3】|守口
	['user/11267011', 'video'],
	//伝説の電波ゲー「美味しんぼ」
	['user/9237082', 'video'],
	// 最大トナメ
	['user/15276928', 'video'],
	// @waki
	['user/5338074', 'video'],
	// デビ｜メダロット
	['user/736614', 'video'],
	// ｜ゆっくり霊夢と魔理沙のガンダム講座
	['user/1997367', 'video'],
	// 【Notrium】 地獄の惑星
	['user/240055', 'video'],
	// 道具のみでクリア
	['user/1436760', 'video'],
	// GTA Chaos
	['user/198679', 'video'],
	// yumeyume
	['user/5250831', 'video'],
	// らんぺ|なんとしてでも生き延びるゆっくりたちの無人島漂流
	['user/9934501', 'video'],
	// 遊戯王　初期最凶決定戦
	['mylist/22233324', ''],
	// Death to Spies|AIUE 
	['mylist/25144446', ''],
	// ゆっくりマインスイーパー|
	['mylist/29080756', ''],
	// TerraFirmaCraft β2|
	['mylist/31952443', ''],
	// ドラクエどうでしょうMonsters2
	['mylist/27660609', '']
];
/** 最新更新時間を格納する。 */
var update_list = [];
/** 一つの更新を確認するときに、開ける間隔 @const */
var request_time = 10000;
/** 新着を送信するチャンネル @const */
var action_channel = '#ニコMUGEN';
/** 新着が来たときに鳴らすサウンドファイル @const */
var sound_file = 'eden_sound.wav';
/** 履歴ファイルのパス @const */
var history_path = 'NicoLog\\niconico.log';

/**
 * @description 初期化とタイマー起動
 */
function event::onChannelText(prefix, channel, text) {
	if (text == 'update' && prefix.nick == myNick) {
		init();
		setTimer();
		send(action_channel, 'Now Updating');
	}
}

/**
 * @description 更新時間の記録
 */
function event::onUnload() {
	writeHistory();
}

/**
 * @description ユーザの数だけタイマーをセット
 */
function setTimer() {
	for (var i = 0; i < user_list.length; i++) {
		(function(num) {
			setTimeout(
				function() {
					getXML(num);
				}, request_time * i
			);
		})(i);
	}
}

/**
 * @description 前回のどこまで更新を確認したか、履歴を書き込みます。
 */
function writeHistory() {
	var file;
	try {
		file = openFile(history_path, false);
		if (file) {
			for (var i = 0; i < user_list.length; i++) {
				var user = user_list[i][0];
				var time = update_list[user_list[i][0]];
				if (time)
					file.writeLine(user + ',' + time);
			}
		}
	} catch ($) { log('error_write: '+$.message); }
	if (file)
		file.close();
}

/**
 * @description 前回の履歴ファイルを読み込んで、配列を返します,ファイルはNicoLog\nico.log.
 * @return {Array} 読み込んだファイルの配列を返す.
 */
function readHistory() {
	var file, array = [], line = '';
	try {
		file = openFile(history_path);
		if (file) {
			while (line = file.readLine()) {
				line = line.split(',');
				array[line[0]] = line[1];
			}
		}
	} catch ($) { log('error_read: '+$.message); }
	if (file)
		file.close();
	return array;
}

/**
 * @description 指定のurlをxml形式で手に入れる
 * @param {string} url rss feedが存在するurl.
 * @return {Object} xml形式の要素を返します.
 */
function getXML(num) {
	var axo = new ActiveXObject('Msxml2.ServerXMLHTTP.6.0');
	//ニコ動のurl
	var nico = 'http://www.nicovideo.jp/';
	//クエリ
	var path = '/' + user_list[num][1];
	var query = '?rss=atom&nothumbnail=1&nomemo=1&nodescription=1&noinfo=1';
	var user = user_list[num][0];
	var url = nico + user + path + query;

	try {
		axo.onreadystatechange = function() {
			if (axo.readyState == 4){
				sendChannel(axo, {'num':num, 'user':user, 'url':url});
			}
		}
		axo.open('GET', url, true);
		axo.send(null);
	} catch (e) { log(e.message + ' : ' + url); }
}

/**
 * @description 前回の履歴を読み込んでupdate_listに上書き
 */
function init() {
	var history = readHistory(), i;
	for (i = 0; i < user_list.length; i++)
		update_list[user_list[i][0]] = history[user_list[i][0]];
}

/**
 * @description 非同期でRSSを監視します
 * @param {objext} _axo .
 * @param {object} _data .
 */
function sendChannel(_axo, _data) {
	try {
		var text = _axo.responseText.replace(/\n|\r/g,'');
		var time = text.match(
			/<published>(\d\d\d\d)-(\d\d)-(\d\d)T(\d\d):(\d\d):(\d\d)/
		);
		var date = new Date(
			time[1], time[2] - 1, time[3], time[4], time[5], time[6]
		);
		//投稿日が前回のものより新しいものが投稿されたら通知
		if ((update_list[_data.user] < date) || !(update_list[_data.user])) {
			var titleMatch = /<entry>.*?<title>(.*?)<\/title>.*?<\/entry>/i.exec(text);
			var linkMatch = /<entry>.*?<link rel="alternate" type="text\/html" href="(.*?)"\/>.*?<\/entry>/i.exec(text);
			if (titleMatch && linkMatch) {
				send(action_channel, titleMatch[1]);
				send(action_channel, linkMatch[1]);
			}
			if (sound_file) playSound(sound_file);
				update_list[_data.user] = date * 1;
			writeHistory();
		}
	} catch(e) {
		log(e.message + ':' + _data.url + ' [tetx]' +text);
	} finally {
		if (_data.num == user_list.length - 1) 
			send(action_channel,'Complete update');
		_axo.onreadystatechange = new Function();/*メモリリーク回避*/
	}
}
