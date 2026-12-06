/**
 * TODO
 * 装飾パーツ（汗とか花）を付け足したい
 * 装飾パーツ２（.zZ,雰囲気を表すもの）を付け足したい
 * @autor sura(bluesura)
 * @description ランダムにパーツを選んで顔文字を生成します。
 */

function random(n) { return Math.floor(Math.random() * (new Date()) % n) }
function randSelect(array) { return array[random(array.length)] }
// function randomVariable(variables, probabilities) {
	// var len_vars = variables.length, len_p = probabilities.length;
	// if (len_vars !== len_p) {
		// return [];
	// }
	// var p = 0;
	// for (var i = 0; i < len_p; i++) {
		// p += probabilities[i];
	// }
	// p = random(p);
	// var sum = 0;
	// for (var i = 0; i < len_vars; i++) {
		// sum += probabilities[i];
		// if (p < sum) {
			// return variables[i];
		// }
	// }
	// return [];
// }

var list_color = [
	'navy', 'green', 'red', 'maroon',
	'purple', 'orange', 'yellow', 'lime',
	'teal', 'aqua', 'blue', 'fuchsia',
	'grey', 'silver'
];
var list_rinkaku = [
	['(', ')'], ['(', ')'], ['|', '|'],
	['｜', '｜'], ['┤', '├'], ['[', ']'],
	['【', '】'], ['＜', '＞'], ['§', '§'],
['《','》'], ['((','))'], ['(((',')))'],
['【','】'], ['从','从'], ['［','］'],
['「','」'], ['『','』'],
['/','ヽ'], ['«','»'],
['≪','≫'], ['〔','〕']

/*utf-8*/
// ,
// ['〖ฺ','〗ฺ'], 
// ['｛','｝'], ['⋞ฺ','⋟ฺ'], ['⊱ฺ','⊰ฺ']
];
var list_otete = [
	['', '', '', '', 'b'],
	['щ', '', '', 'щ', ''], ['φ', '', '', '', ''],
	['∑d', '', '', '', ''], ['', '', 'm', '', ''],
	['', '｢', '', '', '｢'], ['', ' つ', '', '', 'つ'],
	['', ' ', '', '', 'o彡ﾟ'], ['', 'n', '', '', 'η'],
	['', '∩', '', '∩', ''], ['∩', '', '', '', '∩'],
	['ヽ', '', '', '', 'ノ'], ['┐', '', '', '', '┌'],
	['<', '', '', '', '/'], ['o', '', '', '', 'o'],
	['', '', '', '', 'ツ'], ['', '', '', '', 'ﾉｼ'],
	['m9', '', '', '', ''], ['', '', '艸', '', ''],
	['Ψ', '', '', '', 'Ψ'], ['ヾ', '', '', '', 'ノ'],
	['＼', '', '', '', '／'], ['<', '', '', '', '>'],
	['', '', '', '', 'ゞ'], ['', 'ﾉ', '', 'ヾ', ''],
	['(V)', '', '', '', '(V)'], ['∠', '', '', '', '／'],
	['', '', '', '', '丿'], ['┌', '', '', '', '┐'],
	['', '', '', '', 'σ'], ['ч', '', '', 'ч', ''],
];
var list_omeme = [
	['＞', '＜'], ['＾', '＾'], ['・', '・'],
	['´・', '・`'], ['`・', '・´'], ['´', '`'],
	['≧', '≦'], ['ﾟ', 'ﾟ'], ['￣', '￣'],
	['ゝ', '・'], [' ε ', ' ε '], ['T', 'T'],
	['｀', '´'], ['0', '0'], ['^', '^'],
	['●', '・'], ['´ﾟ｀', '´ﾟ｀'], ['Φ', 'Φ'],
	['Θ', 'Θ'], ['б', 'б'], ['『+』', '『+』'],
	['×', '×'], ['￢', '￢'], ['＞', '＜'],
	['≡', '≡'], ['=', '='], ['-', '-'],
	['畄', '畄'], ['＋', '＋'], ['@', '@'],
	['Э', 'Э'], ['｀', '´'], ['◎', '◎'],
	['＊', '＊']
];
var list_okuti = [
	'ω', '∀', '▽', '△', 'Д' , '□', '～', 'ー', 'ェ', 'ρ',
	'o', 'O', 'x', 'X', '∞', 'ｖ', 'V', 'Å', 'ε', 'ｪ',
	'_', '♀', '3', 'ﾛ', '-', 'U', '⊿', 'ｗ', 'W', 'ヮ',
	'A', '－', ' ○ ', 'w', '◇', '￢', '┏_┓', 'へ',
	'  ｰ+ ', '皿', '⌒', 'Å', 'ⅴ', 'ⅲ', 'ｰ',
	'・', '∋', '∈', 'ё', '∧', '0', '＾', 'V',
	'Θ', 'ｏ', '〇', 'ロ', 'ヘ', '▼', 'ж', '＊', 'з', 'З',
	'一', '＿', '―', 'I', 'Ι', 'Ａ', '∇', '(ェ)',
	'ε( ', ' )3',
	'Щ', '┏┓'
];
var list_center_ohana = [
	'(OO)'
];
var list_left_ohana = [
	'C', 'Ｃ', 'c', '⊂', 'ι', '<', '・・'
];
var list_right_ohana = [
	'ゝ', 'ゝ', '⊃', '・・'
];
var list_ohana_okuti = ['_', '＿'];
var list_hoppe = [
	['#', '#'],
	['*', '*'], ['｡', '｡'], ['｡', ''],
	['', '｡'], [',,', ',,'], [' ', 'υ'], ['=', '='],
	['●', '●'], ['○', '○'], ['≡', '≡'], ['ｏ', 'ｏ']
];

for (var i = 0, length = list_center_ohana.length; i < length; i++) {
	list_okuti.push(list_center_ohana[i]);
}
for (var i = 0, length = list_left_ohana.length; i < length; i++) {
	for (var j = 0, mouthLength = list_ohana_okuti.length; j < mouthLength; j++) {
		list_okuti.push(list_left_ohana[i] + list_ohana_okuti[j]);
	}
}
for (var i = 0, length = list_right_ohana.length; i < length; i++) {
	for (var j = 0, mouthLength = list_ohana_okuti.length; j < mouthLength; j++) {
		list_okuti.push(list_ohana_okuti[j] + list_right_ohana[i]);
	}
}

function event::onChannelText(_prefix, _channel, _text) {
	if (/#(凶悪MUGEN_雑談|MUGEN凶悪info|ニコMUGEN)/.test(_channel)) {
		if (!/\[(マクロ|スクリプト|macro|script)\]/i.test(_text)) {
			if (/^(顔文字|kaomoji)$/.test(_text)) {
				send(_channel, '[script]' + generateAA());
			}
		}
	}
}

function generateAA() {
	var color = '';//'<color ' + randSelect(list_color) + '>';
	var rinkaku = randSelect(list_rinkaku);
	var otete = random(4) === random(4) ? randSelect(list_otete) : '';
	var omeme = randSelect(list_omeme);
	var okuti_ohana = randSelect(list_okuti);
	var hoppe = random(4) === random(4) ? randSelect(list_hoppe) : '';

	return random(40) === 24 ? rare() : color + [
		otete[0],
		rinkaku[0],
		otete[1] || (otete[3] ? '' : hoppe[0]),
		omeme[0],
		okuti_ohana || otete[2],
		omeme[1],
		otete[3] || (otete[1] ? '' : hoppe[1]),
		rinkaku[1],
		otete[4]
	].join('');
}

function rare() {
	return randSelect([
		'ξ：D)|￣|_', '_(:зゝ∠)_', '<(´・*　)',
		'くコ：彡'
	]);
}

function big() {
	var aa = [
		['*', '′', 'З', '、', '*'],
		['    ( ◇)', '――|v-v', '     ﾉ ゝ']
	];
}