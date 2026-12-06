/**
 * @autor sura(bluesura).
 * @description ぬるぽと発言するとガッするスクリプト.
 */

function random(n) { return Math.floor(Math.random() * 1000 % n) }
function randSelect(array) { return array[random(array.length)] }

var reg_keyword1 = /^(ぬ|ヌ|ﾇ|nu)[\s|　]*(る|ル|ﾙ|ll)[\s|　]*(ぽ|ポ|ﾎﾟ|po)[\s|　]*$/i;
var reg_keyword2 = /(ぬ|ヌ|ﾇ|nu)(る|ル|ﾙ|ll)(ぽ|ポ|ﾎﾟ|po)/i;

function event::onChannelText(_prefix, _channel, _text) {
	if (/#(凶悪MUGEN_雑談|MUGEN凶悪info|ニコMUGEN)/.test(_channel)) {
		if (!/\[(マクロ|スクリプト|macro|script)\]/i.test(_text)) {
			if (reg_keyword1.test(_text)||reg_keyword2.test(_text)) {
				send(_channel, '[script]' + generateGa());
			}
		}
	}
}

function generateGa() {
	return randSelect([
		'ガッ！', 'ｶﾞｯ!',
		'■－⊂(`・ω・)彡★ガッ', '・∀・)つ｀Д´）ガッ', 'ガッ∵(´ε(○=(ﾟ∀ﾟ　)',
		'■━⊂(　・∀・) 彡 ｶﾞｯ☆`Д´)ﾉ', 'ヽ( ・∀・)ﾉ┌┛ｶﾞｯΣ(ﾉ`Д´)ﾉ',
		'ヽ( ﾟ∀ﾟ)ﾉ┌┛)`Дﾟ)･:;ｶﾞｯ!!'
		//'', '', ''
	]);
}
