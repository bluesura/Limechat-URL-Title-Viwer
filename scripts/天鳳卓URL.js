var mahjong = (function() {

var url = '',
	path = 'Mahjong\\url.log',
	reg_notice = /^(url|うｒｌ|topic|とぴっく|とぴｃ|トピック|卓|たく|たく|taku|個室|こしつ)$/i,
	reg_change = /^(change|変更|ちゃんげ|チェンジ|random|らんだむ|ランダム|らんどｍ|new)$/i,
	reg_all_tenho_url = /(http:\/\/tenhou\.net\/0\/\?L\d\d\d\d)/i,
	reg_tenho_url = /^(http:\/\/tenhou\.net\/0\/\?L\d\d\d\d)$/i,
	reg_tenho_number = /^(L\d\d\d\d)$/i,
	reg_tenho = /^(tenhou|天鳳)$/i,
	reg_janryumon = /^(janryumon|雀龍門)$/,
	list_channel = ['#凶悪MUGEN_麻雀'],
LimechatEvents = {
	onLoad: function() {
		if (!url) {
			readHistory();
		}
	},
	onUnload: function() {
	},
	onTopic: function(_prefix, _channel, _topic) {
		if (reg_all_tenho_url.test(_topic)) {
			url = RegExp.$1;
		}
	},
	onChannelText: function(_prefix, _channel, _text) {
		if (isChannel(_channel)) {
			if (reg_tenho_url.test(_text)) {
				changeTopic(_channel, RegExp.$1);
			} else if (reg_tenho_number.test(_text)) {
				changeTopic(_channel, 'http://tenhou.net\/0/?' + RegExp.$1);
			} else if (reg_change.test(_text)) {
				generateURL(_channel);
			} else if (reg_notice.test(_text)) {
				send(_channel, '<color red><bold>[天鳳]<stop> ' + url);
			} else if (reg_tenho.test(_text)) {
				send(_channel, '<color red><bold>[天鳳]<stop> http://tenhou.net/');
			} else if (reg_janryumon.test(_text)) {
				send(_channel, '<color red><bold>[雀龍門]<stop> http://janryumon.plaync.jp/');
			}
		}
	}
};

function random(_length) {
		return Math.floor(Math.random() * (new Date()) % _length)
}
function isChannel(_channel) {
	for (var i = 0, length = list_channel.length; i < length; i++) {
		if (_channel === list_channel[i]) {
			return true;
		}
	}
	return false;
}
function readHistory() {
	var file, line = '';
	try {
		file = openFile(path);
		if (file) {
			while (line = file.readLine()) {
				url = line;
			}
		}
	} catch ($) { log('error_read: '+$.message); }
	if (file)
		file.close();
}
function changeTopic(_channel, _url) {
	url = _url;
	setMahjongTopic(_channel, url);
	writeHistory();
}
function generateURL(_channel) {
	url = 'http://tenhou.net/0/?L' + (random(7000) + 1000);
	setMahjongTopic(_channel, url);
	writeHistory();
}
function setMahjongTopic(_channel, _message) {
	topic(_channel, '現在のURLは ' + _message + ' です。「new」で新しいURLを表示、「url」で今打っている場所のURLを表示します。');
}
function writeHistory() {
	var file;
	try {
		file = openFile(path, false);
		if (file) {
			file.writeLine(url);
		}
	} catch ($) { log('error_write: '+$.message); }
	if (file)
		file.close();
}

return LimechatEvents;
})();

function event::onLoad() {
	mahjong.onLoad();
}

function event::onTopic(_prefix, _channel, _topic) {
	mahjong.onTopic(_prefix, _channel, _topic);
}

function event::onUnload() {
	mahjong = null;
}

function event::onChannelText(_prefix, _channel, _text) {
	mahjong.onChannelText(_prefix, _channel, _text);
}
