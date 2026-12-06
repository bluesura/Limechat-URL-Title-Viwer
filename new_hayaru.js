/**
 * @autor sura.
 * @description その顔文字は流行らない。絶対に！.
 */

var HAYARU = (
	

)();

var UserTimer = function(_time) {
	if (!_time) _time = 8;
	var user_list = {/*user_name:time*/},
			timer = 0,
			time = _time;
	/**
	 Userの時間を管理
	 */
	function setTimer() {
		for (var i in user_list) {
			if (--user_list[i] <= 0)
				delete user_list[i];
		}
		if (!checkLength(user_list))
			clearInterval(timer);
	}

	/** Objectがどれだけ要素を持っていいるか？
	 @param {Object} _obj 確認するObject.
	 @return {Number} 個数.
	 */
	function checkLength(_obj) {
		var count = 0, i;
		for (i in _obj)
			count++;
		return count;
	}

	/**
	 @param {String} _nick 確認するObject.
	 @return {Number} 個数.
	 */
	this.checkUser = function(_nick) {
		if (!user_list[_nick]) {
			user_list[_nick] = time;
			timer = setInterval(setTimer, 1000);
		} else if (user_list[_nick]) {
			return false;
		}
		return true;
	}
}
var user_timer = new UserTimer();

function random(n) { return Math.floor(Math.random() * (new Date()) % n) }
function randSelect(array) { return array[random(array.length)] }

var reg_hayaru = new RegExp(
	'.*ω[^・]?[^・]?｀.?.?[*＊].?.?[）\)].*' + '|' +
	'.*[（\(].?.?[*＊].?.?´[^・]?[^・]?ω.*' + '|' +
	'*[^・]?[^・]?´[^・]?[^・]?ω[^・]?[^・]?｀[^・]?[^・]?*'
);
var reg_unhayaru = /^(\(\*[^´]ω[^｀]\*\))$/;

function event::onChannelText(_prefix, _channel, _text) {
	if (!/\[(マクロ|スクリプト|macro|script)\]/i.test(_text)) {
		if (reg_hayaru.test(_text)) {
			if (_prefix.nick != myNick) {
				if (user_timer.checkUser(_prefix.nick)) {
					send(_channel, '[スクリプト]' + generateHayaru());
				}
			}
		} else if (reg_unhayaru.test(_text)) {
			send(_channel, '[スクリプト]（*´ω｀*）ﾅﾝﾅﾝﾀﾞｿﾉﾒﾊｧ!')
		}
	}
}

function event::onChannelNotice(_prefix, _channel, _text) {
	if (!/\[(マクロ|スクリプト|macro|script)\]/i.test(_text)) {
		if (reg_hayaru.test(_text)) {
			if (_prefix.nick != myNick) {
				if (user_timer.checkUser(_prefix.nick)) {
					playSound(sound_file);
					send(_channel, '[スクリプト]' + generateHayaru());
				}
			}
		}
	}
}

function generateHayaru() {
	return randSelect([
		'ｳｪｰｲ ( 0w0)┌┛）´ω｀*）',
		'（*´u　三○┤ ゜ ∀ ゜ ├○三　u｀*）',
		'((((　｀・ω・)⊃)) ω｀）､;\'.･',
		'(ﾉ｀・ω・)/|)  ―(*´ω｀*)→',
		'ﾍ(*ﾟｰﾟ)┌┛)ω｀*)ﾉ',
		'■━⊂(　・∀・) 彡 ｶﾞｯ☆)ω｀*)ﾉ',
		'(　｀д´)=C＜´ω｀*)',
		'（；`・ω・）ｏ━ヽ_｡･（*´ω｀*）ﾟ･_フ))　チャーハン作るよ！',
		'(´∀｀)／~~~~~~~~~ )´ω｀*)',
		'(*´ω｀（乂・∀・)三',
		'(ﾍ｀∀´)/鹵巛巛巛ω｀*)',
		'ﾊﾔﾗﾅｲﾏﾎｳ(´･ω･`)つ―*\'``*:.｡.｡.:*･゜ﾟ･*ω｀*)',
		'ﾆﾌﾗﾑ(´･ω･`)つ―* .:;.;ω｀:*,.',
		'|--┫)´ω｀(┣--|',
		'ε=＼＿○ﾉ)´ω｀(⊂(^Д^m9⌒｀)⊃',
		'(o｀･ω･)σ))ω｀*)',
		'○￣□￣)=○))ω｀((○=(￣□￣○ｵﾗｵﾗｵﾗｧ!',
		'━━╋(◇)彡　ｽﾊﾟｯ(*´| |｀*)',
		'||Φ|(*|´|ω|｀|*)|Φ||',
		'(　ﾟдﾟ)､ﾍﾟｯ*´ω｀*)',
		'( ‘д‘⊂彡☆))´ω｀*)ﾊﾟｰﾝ',
		'Σ(´ω ((((○三 θ┐ヽ(´∀｀ )ﾉﾎﾞｰﾙﾊﾄﾓﾀﾞﾁ',
		'(ﾟ⊿ﾟ)ﾊﾔﾗﾈ (*´ω｀*) ﾊﾔﾗﾝ(`皿´)',
		'( ﾟДﾟ)＜呪呪呪呪 (*´ω｀*)',
		'ｳﾝｺｰ!!>(ﾉ・∀・)ﾉ=●*´ω｀*)',
		' (ﾟдﾟ（ ::: * ::: ） =3 ﾌﾞｯ*´ω｀*)',
		'火火炎*´ω｀*炎火火',
		'(」o|o)」〓〓〓〓〓〓*´ω｀*）',
		'θヽ( ^^)Ξ( ^^)ノθ )´ω｀*)',
		'（*´ω｀ (( ＞∩（・ω・）∩＜ )) ´ω｀*)',
		'＝＝＝＝＝Σ＞三二二二核＞ *´ω｀*)',
		'(｀・ω-)y=ー  ‥…----------･)*´ω｀*)・∵.',
		'むせる(=◎゜。=)┳━　-----・（*´ω｀*）・∵.',
		'(ノ｀Д´)ノ彡┻━┻)*´ω｀*)・∵.',
		'（*´ω｀*）＜ﾀﾏﾆﾊﾊﾔｯﾃﾓｲｲﾖﾈ!'
	]);
}
