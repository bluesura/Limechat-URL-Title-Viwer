/**
 * @autor sura(bluesura).
 * @description ラーメンタイマー.
 */

var User = function() {
	var user_list = {/*user_name:time*/};
	/**
	 Userの追加
	 @param {String} _nick 追加する名前.
	 */
	this.setUser = function(_nick) {
		if (!user_list[_nick]) {
			user_list[_nick] = true;
			return true;
		}
		return false;
	}
	/**
	 Userの削除
	 @param {String} _nick 削除する名前.
	 */
	this.removeUser = function(_nick) {
		if (user_list[_nick]) {
			delete user_list[_nick];
			return true;
		}
		return false;
	}
}
var user = new User();

function event::onChannelText(_prefix, _channel, _text) {
	if (/#(凶悪MUGEN_雑談|MUGEN凶悪info|ニコMUGEN)/.test(_channel)) {
		if (!/\[(マクロ|スクリプト|macro|script)\]/i.test(_text)) {
			if (/^(ラーメン)?タイマー/.test(_text)) {
				setRamen(_prefix, _channel, _text);
			}
		}
	}
}

function setRamen(_prefix, _channel, _text) {
	var nick = _prefix.nick;
	if (user.setUser(nick)) {
		if (/タイマー([1-9１-９])/.exec(_text)) {
			var table_number = {
				'０':0, '１':1, '２':2, '３':3, '４':4,
				'５':5, '６':6, '７':7, '８':8, '９':9
			};
			var time = RegExp.$1.replace(/([１-９])/g, function(em_number) {
				return table_number[em_number];
			});
			setTimeout(function() {
				sendComplete(nick, _channel, time);
			}, time * 60000);
			send(_channel, '[script]Timer(' + time + '分);')
		} else {
			setTimeout(function() {
				sendComplete(nick, _channel, 3);
			}, 180000);
			send(_channel, '[script]Timer(3分);')
		}
	} else {
		send(_channel, '[script]' + nick + 'さんのタイマーはセットされてますよ（*´ω｀*）')
	}
}

function sendComplete(_nick, _channel, _time) {
	user.removeUser(_nick);
	send(_channel, '[script]ジャスト' + _time + '分だ！' + _nick + '、いい夢見れたかよ。')
}
