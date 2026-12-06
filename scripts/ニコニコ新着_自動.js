/**
 * @author sura(bluesura)
 * twitter: bluesura
 */

var user_list = [
	//セルはら|
	['user/83530', 'video'],
	//|GURI
	['user/492978', 'video'],
	//ランダムセレクトサバイバル
	['mylist/12059834', ''],
	//矛vs盾|セイル
	['user/16422188', 'video'],
	// //マシロふぁんぐ軍vsＣミスト軍|めそ
	// ['user/20559134', 'video'],
	//Top Rankers|なるたけ
	['user/15885012', 'video'],
	// //【たぶんSMH未満】|CED
	// ['user/13127474', 'video'],
	// //オニワルド以上鬼巫女零くらい|二酸化
	// ['user/12229216', 'video'],
	//|lifeset value=0
	['user/10064527', 'video'],
	//強以上|あまぐり
	['user/10468060', 'video'],
	//|pprn
	['user/1668319', 'video'],
	//【殺奪】|meijin
	['user/522915', 'video'],
	//タイムアタック
	['mylist/26109617', '']
	// //神未満 シングルランセレトーナメント|MarineOurOasis
	// ['mylist/19201270', '']
];
/** 最新更新時間を格納する。 */
var update_list = [];
/** タイマーの基本時間 @const */
var all_time = 60000;
/** 一つの更新を確認するときに、開ける間隔 @const */
var request_time = 10000;
/** 新着を送信するチャンネル @const */
var action_channel = '#ニコMUGEN';
/** 新着が来たときに鳴らすサウンドファイル @const */
var sound_file = 'eden_sound.wav';
/** 履歴ファイルのパス @const */
var history_path = 'NicoLog\\nico.log';

/**
 * @description 初期化とタイマー起動
 */
function event::onLoad() {
	init();
	setInterval(setTimer, all_time + request_time * user_list.length);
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
	try {
		for (var i = 0; i < user_list.length; i++) {
			(function(_num) {
				setTimeout(
					function() {
						getXML(_num);
					}, 5000 * i
				);
			})(i);
		}
	} catch(e) {}
}

/**
 * @description 前回のどこまで更新を確認したか、履歴を書き込みます。
 */
function writeHistory() {
	var file = openFile(history_path, false);
	try {
		if (file) {
			for (var i = 0; i < user_list.length; i++) {
				var user = user_list[i][0];
				var time = update_list[user_list[i][0]];
				if (time)
					file.writeLine(user + ',' + time);
			}
		}
	} catch (e) { log('error_write: ' + e.message); }
	if (file)
		file.close();
}

/**
 * @description 前回の履歴ファイルを読み込んで、配列を返します,ファイルはNicoLog\nico.log.
 * @return {Array} 読み込んだファイルの配列を返す.
 */
function readHistory() {
	var file, array = [], line;
	try {
		if (file = openFile(history_path)) {
			while (line = file.readLine()) {
				line = line.split(',');
				array[line[0]] = line[1];
			}
		}
	} catch (e) { log('error_read: ' + e.message); }
	if (file)
		file.close();
	return array;
}

/**
 * @description 指定のurlをxml形式で手に入れる
 * @param {string} url rss feedが存在するurl.
 * @return {Object} xml形式の要素を返します.
 */
function getXML(_num) {
	var axo = new ActiveXObject('Msxml2.ServerXMLHTTP.6.0');
	var nico = 'http://www.nicovideo.jp/';
	var path = '/' + user_list[_num][1];
	var query = '?rss=atom&nothumbnail=1&nomemo=1&nodescription=1&noinfo=1';
	var user = user_list[_num][0];
	var url = nico + user + path + query;

	axo.onreadystatechange = function() {
		if (axo.readyState == 4){
			sendChannel(axo, {'user':user, 'url':url});
		}
	}
	axo.open('GET', url, true);
	axo.send('');
}

/**
 * @description 前回の履歴を読み込んでupdate_listに上書き
 */
function init() {
	for (var i = 0, history = readHistory(); i < user_list.length; i++) {
		update_list[user_list[i][0]] = history[user_list[i][0]];
	}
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
		if (time) {
			time = new Date(
				time[1], time[2] - 1, time[3], time[4], time[5], time[6]
			);
			//投稿日が前回のものより新しいものが投稿されたら通知
			if ((update_list[_data.user] < time) || !(update_list[_data.user])) {
				var titleMatch = /<entry>.*?<title>(.*?)<\/title>.*?<\/entry>/i.exec(text);
				var linkMatch = /<entry>.*?<link rel="alternate" type="text\/html" href="(.*?)"\/>.*?<\/entry>/i.exec(text);
				if (titleMatch && linkMatch) {
					send(action_channel, titleMatch[1]);
					send(action_channel, linkMatch[1]);
				}
				if (sound_file) playSound(sound_file);
				update_list[_data.user] = time * 1;
				writeHistory();
			}
		}
	} catch(e) {
		log(e.message + ':' + _data.url + text);
	} finally {
		_axo.onreadystatechange = new Function();/*メモリリーク回避*/
	}
}