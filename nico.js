/**
 * @autor sura.
 * @description .
 */

function random(n) { return Math.floor(Math.random() * 10000000 % n) }

var reg_keyword1 = /^test$/i;
var RAND_SEED = 20196760;

function event::onChannelText(_prefix, _channel, _text) {
	if (/#(凶悪MUGEN_雑談|MUGEN凶悪info|ニコMUGEN)/.test(_channel)) {
		if (!/\[(マクロ|スクリプト|macro|script)\]/i.test(_text)) {
			if (reg_keyword1.test(_text)) {
				send(_channel, '[script]' + generateNicoURL());
			}
		}
	}
}

function generateNicoURL() {
	return 'http://www.nicovideo.jp/watch/sm' + random(RAND_SEED);
}