function random(n) { return Math.floor(Math.random() * 1000 % n) }
function randSelect(array) { return array[random(array.length)] }

function event::onJoin(_prefix, _channel) {
	if (_channel == '#凶悪MUGEN_雑談') {
		send(_channel, '[マクロ]' + _prefix.nick + 'さん、' + randSelect([
			'<color orange>Merry Christmas!', '<color orange>メリークリスマス！', '<color yellow>メリークリスマス！', '<color red>ﾒﾘｰｸﾙｼﾐﾏｽ',
			'<color aqua>めりーくりすます♪', 'めりめりくりすますん', '<color yellow>☆メリークリスマス☆', '<color yellow>★*ﾟ*☆*ﾟ*めりーくりすます*ﾟ*☆*ﾟ*★', '<color>(*´ω｀)o<color yellow>【★メ☆リ★ク☆リ★】<color>o(´ω｀*)', '<color yellow>［†+。:.゜Merry Christmas゜.:。+†］'
		]));
	}
}
