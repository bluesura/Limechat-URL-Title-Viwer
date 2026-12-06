// 動作チェック用
// https://skydrive.live.com/?cid=80e5373914330c8a&sc=documents&uc=2&id=80E5373914330C8A%21126
// //ニコ専用チェック
// http://www.nicovideo.jp/watch/sm16233278
// sm17232371
// //アンカーチェック
// http://lunatic284.blog90.fc2.com/blog-entry-9215.html#comment
// //pixiv専用チェック
// http://www.pixiv.net/member_illust.php?mode=medium&illust_id=22732377
// //youtube専用チェック
// http://www.youtube.com/watch?v=w-vH8orvNSc
// //斧専用チェック
// http://www1.axfc.net/uploader/N/so/139588
// //バイナリファイル専用チェック
// http://muvluv-alternative.game-server.cc/cgi-bin/mugen-up/src/up4433.rar
// //getuploader専用チェック
// http://u6.getuploader.com/falljohn/download/91/test-Oya-Change.zip
// //文字コードチェック
// http://analyticsfile.web.fc2.com/test_page/eucjp.htm
// http://analyticsfile.web.fc2.com/test_page/sjis.htm
// http://analyticsfile.web.fc2.com/test_page/sjis2.htm
// http://analyticsfile.web.fc2.com/test_page/sjis3.htm
// http://analyticsfile.web.fc2.com/test_page/space.htm
// http://analyticsfile.web.fc2.com/test_page/utf8.htm
// http://analyticsfile.web.fc2.com/test_page/shiftjis_utf8.htm

//2012/04/14
// nmにも対応
//2012/03/13
// 背景反転＜reverse＞　下線＜underline＞　効果停止＜stop＞
// <color>を<stop>に変更
// [script]->[URL]
// sm??????のURLを表示
//2012/01/26
// アンカーの消去ミス
//2012/01/21
// <head>の文字コードミスってたorz
//2012/01/12
// RegExp.$1を元に戻す,変数の値が変になる問題は未解決
// xmlhttp の対応versionを増やす
// Range Headerに対応
//2011/12/11
// たまに変な結果が入ることがある、RegExp.$1が原因かもしれない。で修正(違ったかも)
//2011/12/08
// 「何も表示しない」なんてことはないようにした
//2011/12/07
// Streamの処理限界量を５MB（笑）に制限
// error処理をちょい追加
// GET,HEADの処理を１つに
//2011/12/06
// byte計算方法とか微調整
//2011/12/05
// eval関数いい加減使うのあれなんで廃止
// unescapeHtmlCharacterの量が多すぎたので最小限に
// HEADでいったん安全性？確認する
// byteを表示するようにしてみた
// utf-8別に変換し直さなくていいんじゃね？

//TODO
// 複数URLに対応させる?
// sliceするのは微妙？

/**
 @description LimechatでのURL解析用スクリプト.
 @author sura.
 @version v1_4_1.
 @since 2011/08/21.
 */

/**
 @description Limechatが用意した関数.
 @param {Object} _prefix ユーザについての情報が入っている.
 @param {String} _channel チャンネル名が入れられている.
 @param {String} _text 発言が入れられている.
 */
function event::onChannelText(_prefix, _channel, _text) {
	TITLE.onChannelText(_prefix, _channel, _text);
}

function event::onUnload() {
	TITLE = null;
}

var TITLE = (function() {

var title = {
	onLoad: function() {
	},
	onUnload: function() {
	},
	onChannelText: function(_prefix, _channel, _text) {
		if(/^([sn]m\d{3,8})/i.exec(_text)) {
			var nicoURL = 'http://www.nicovideo.jp/watch/' + RegExp.$1;
			send(_channel, '<color red><bold>[URL] <stop><bold>' + nicoURL);
			getHTTP(_channel, convertURL(nicoURL), 'HEAD');
		} else if (/(https?:\/\/[\w-~+*_@.,';:!?$&=%#()\/]+)/i.exec(_text)) {
			getHTTP(_channel, convertURL(RegExp.$1), 'HEAD');
		}
	}
};

/**
 @description 特定のURLを別のURLに置き換えます.
 @param {String} _url 変換するURL.
 @return {String} 変換されたか・されてないURL.
 */
function convertURL(_url) {
	if (/^http:\/\/(?:www.nicovideo.jp\/watch|nico\.ms)\/((?:[sn]m)?\d+)/.exec(_url))
		return 'http://ext.nicovideo.jp/api/getthumbinfo/' + RegExp.$1;
	else if (/^http:\/\/www.youtube.com\/watch?.*?v=([\-\w]+)/.exec(_url))
		return 'http://gdata.youtube.com/feeds/api/videos/' + RegExp.$1;
	return _url.replace(/#\w*$/, '');/*アンカー回避*/
}

/**
 @description あらかじめヘッダーでGETしていいものか確認.
 @description URL先をゲットして、タイトルを解析し、それを指定のチャンネルに送信します.
 @param {String} _channel 送信するチャンネル名.
 @param {String} _url GETするURL.
 */
function getHTTP(_channel, _url, _method) {
	var axo = XMLHttpRequest();
	// axo.setTimeouts(5*1000,5*1000,15*1000,15*1000);
	axo.onreadystatechange = function() {
		if (axo.readyState == 4) {
			try {
				if (_method == 'GET') {
					// タイトル表示
					send(_channel, '<color>07[URL] <stop>' + checkUrl(_url, encodeCharset(axo)));
				} else if (_method == 'HEAD') {
					if (/(text\/\w+|application\/atom(cat|svc)?\+xml)/.exec(axo.getResponseHeader('Content-Type'))) {
						getHTTP(_channel, _url, 'GET');
					} else if (axo.getResponseHeader('Content-Length')) {
						// ファイルサイズ表示
						send(_channel, '<color>07[script] <stop><' + getStringFilesize(axo.getResponseHeader('Content-Length')) + '>');
					}
				}
			} catch (e) {} finally {
				axo.onreadystatechange = new Function();/*メモリリーク回避*/
			}
		}
	}
	try {
		axo.open(_method, _url, true);
		if (_method == 'GET') {
			axo.setRequestHeader('Range','bytes=0-32768');/*Range Headerで分割ダウンロード*/
			axo.setRequestHeader('User-Agent','Mozilla/5.0 (compatible; url_v1.4.0@limechat;)');
		}
		axo.send('');
	} catch (e) {
		axo.onreadystatechange = new Function();/*メモリリーク回避*/
		send(_channel, e.message+'みたい。ごめんネ（*´ω｀*）');
	}
}

/**
 @description あらかじめヘッダーでGETしていいものか確認.
 @return ActiveXObject(XMLHTTP) Objectを返します。.
 */
function XMLHttpRequest() {
	var progIDs = [
		,
		'Msxml2.ServerXMLHTTP.5.0',
		'Msxml2.ServerXMLHTTP.4.0',
		'Msxml2.ServerXMLHTTP.3.0',
		'Msxml2.ServerXMLHTTP',
		'Microsoft.ServerXMLHTTP',
		'Msxml2.XMLHTTP.6.0',
		'Msxml2.XMLHTTP.5.0',
		'Msxml2.XMLHTTP.4.0',
		'Msxml2.XMLHTTP.3.0',
		'Msxml2.XMLHTTP',
		'Microsoft.XMLHTTP'
	];

	for (var i = 0; i < progIDs.length; ++i) {
		try {
		} catch (e) {
			if (i == progIDs.length - 1)
				log('XMLHTTPが使用できません。');
		}
	}
	return new ActiveXObject('Msxml2.ServerXMLHTTP.6.0');
}

/**
 @description ADODB.Streamでバイナリデータを記述されている文字コードに変換して返します.
 @param {Object} _axo ActiveXObject('Msxml')でGETしたObject.
 @return {String} 変換された文字列.
 */
function encodeCharset(_axo) {
	var stream = new ActiveXObject('ADODB.Stream');
	var charset = '_autodetect';
	try {
		var text = _axo.responseText.slice(0, 1024*1024/2);
		if (_axo.getResponseHeader('Content-Type').match(/charset=["']?([\w-]+)/i)) {
			charset = RegExp.$1;
		} else if (text.match(/<head(?:.|\n)*?>(?:.|\n)*?charset=["']?([\w-_]+)(?:.|\n)*?<\/head>/i)) {
			charset = RegExp.$1;
		}
	} catch (e) {
		charset = 'Shift_JIS';
	} finally {
		if (charset === 'utf-8') { return text; }
		stream.Charset = charset;
	}
	try {
		stream.Open();
		stream.Type = 1;
		stream.Write(_axo.responseBody);
		stream.Position = 0;
		stream.Type = 2;
		text = stream.ReadText();
	} catch (e) {} finally {
		stream.Close();
	}
	return text;
}

/**
 @description URLを種類ごとに振り分けて解析しその返却されてきた結果を返します.
 @param {String} _url GETしてきたURL.
 @param {String} _text GETしてきた内容.
 @return {String} 解析結果.
 */
function checkUrl(_url, _text) {
	return (cleanText(unescapeHtmlCharacter(hosts['*'](_text))));
}

var hosts = {
/**
 @description タイトルのタグを調べて返します.
 @param {String} _text GETしてきた内容.
 @return {String} 解析結果.
 */
	'*': function (_text) {try {
		if (/<title.*?>((?:.|\n|\r)*?)<\/title>/i.exec(_text))
			return RegExp.$1;
		else
			return 'No Title';
	} catch (e) {return e.message;}}
};

/**
 @description 余分なスペース・改行を削除したり、一定の長さに整える.
 @param {String} _text 整理する文字列.
 @return {String} 整理された文字列.
 */
function cleanText(_text) {
	var regexp = /(^[\s|　]+|[\s|　]+$|\n|\r)|([\s|　]+)/g;
	var callback = function(all, zero, one) {
		if (zero)
			return '';
		else if (one)
			return ' ';
	};
	try {
		_text = _text.replace(regexp, callback);
		if (_text.length > 150) {
			_text = _text.slice(0, 150) + '...'
		}
	} catch (e) {log(e.message + ' : ' + _text)}
	return _text;
}

/**
 @description HTML文字コード表現から文字列へ
 @param {String} _text 変換する文字列.
 @return {String} 変換された文字列.
 */
function unescapeHtmlCharacter(_text) {
	var ReplaceReg = new RegExp(/&#(\d+);?|&#x([0-9a-fA-F]+);?|&(amp|gt|lt|nbsp|quot)(;)?/g);
	var Entities = {'nbsp': 160, 'quot': 34, 'gt': 62, 'lt': 60, 'amp': 38};
	try {
		var temp;
		while(_text != (temp = _text.replace(ReplaceReg, function(str, num, hex, ent,l) {
			if (num)
				return String.fromCharCode(num);
			else if (hex)
				return String.fromCharCode(parseInt('0x' + hex));
			else if (Entities[ent])
				return String.fromCharCode(Entities[ent]);
			else
				return '&' + ent + l;
		}))){_text = temp;};
	} catch (e) {log(e.message + ' : ' + _text)}
	return _text;
}

return title;
})();
