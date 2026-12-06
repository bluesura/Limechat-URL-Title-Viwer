/**
 @description .
 @author sura.
 @version v0.
 @since 2011/04/29.
 */

function event::onLoad() {
	// A.onLoad();
}

function event::onUnload() {
	A = null;
}

var A = (function() {
var channel = '#凶悪MUGEN_test';
var update = null;

function init() {
	if (update === null) {
		update = {
			'twitter': readFile('twitter.log'),
			'mugen_guild': readFile('mugen_guild.log'),
			'niconico': readFile('niconico.log')
		};
	}
}

function finish() {
	// for (var i in update) {
		
	// }
}

var property = {
	onLoad: function() {
		init();
		getTweets('%23MUGEN%E6%9B%B4%E6%96%B0%E6%83%85%E5%A0%B1');
	},
	onUnload: function() {
	}
};

/**
 * @description 前回のどこまで更新を確認したか、履歴を書き込みます。
 * @param {Array} _text .
 */
function writeHistory(_text) {
	try {
		var file = openFile(history_path, false);
		if (file) {
			for (var i = 0, length = _text.length; i < length; i++) {
				file.writeLine(_text[i]);
			}
		}
	} catch ($) {
		log('error_write:' + $.message);
		file.close();		
		return false;
	}
	file.close();
	return true;
}

/**
 * @description 前回の履歴ファイルを読み込んで、配列を返します,ファイルはNicoLog\nico.log.
 * @param {String} _path .
 * @return {Array} 読み込んだファイルの配列を返す.
 */
function readFile(_path) {
	try {
		var file = openFile(_path);
		var array = [];
		if (file) {
			var line = '';
			while (line = file.readLine()) {
				array.push(line);
			}
		}
	} catch ($) {
		log('error_write: ' + $.message);
	} finally {
		file.close();
	}
	return array;
}

getNiconicoSearch('mugen')
function getNiconicoSearch(_keyword, _type, _alt, _page, _sort, _order) {
	var url = 'http://www.nicovideo.jp';

	// http://www.nicovideo.jp/tag/mugen
	// http://www.nicovideo.jp/search/mugen
	// http://www.nicovideo.jp/mylist_search/mugen

	// type: search（キーワード検索）, tag（タグ検索） default, mylist_search(マイリスト検索)
	switch (_type) {
		case 'tag':
			url += '/tag';
		break;
		case 'keyword':
			url += '/search';
		break;
		case 'mylist':
			url += '/mylist_search';
		break;
		default:
			url += '/tag';
		break;
	}

	if (_keyword.length) {
		url += '/' + encodeURIComponent(_keyword);
	} else {
		log('_keywordを入力はよ！');
		return;
	}

	// alt:データ返却型
	// xml
	// json default
	// array
	// 検索結果は以下のように取得されます。
	// JSONの場合
	// {
			// "isNotError":取得できたかどうか（boolean）
			// "results":ヒット数,
			// "pages":総ページ数,（ニコニコの仕様で50ページまで）
			// "entry":[
					// {
							// "id":動画ID,
							// "description":説明,
							// "url":URL,
							// "thumbUrl":サムネイルのURL,
							// "length":動画の長さ,
							// "viewCount":再生数,
							// "mylistCount":マイリスト数,
							// "commentCount":コメント数
					// },・・・
			// ]
	// }

	// XMLの場合
	// <feed>
			// <isNotError>取得できたかどうか（boolean）
			// <results>ヒット数
			// <pages>総ページ数（ニコニコの仕様で50ページまで）
			// <entry>
							// <id>動画ID
							// <description>:説明
							// <url>URL
							// <thumbUrl>:サムネイルのURL
							// <length>動画の長さ
							// <viewCount>:再生数
							// <mylistCount>:マイリスト数
							// <commentCount>:コメント数
			// </entry>
	// </feed>

	url += '?';

	// page:ページ数
	// default なし
	if (_page > 0) {
		url += 'page=' + _page + '&';
	}

	// sort:
	// v（再生数順）, n（新着コメント順）, r（コメント数順）,
	// m（マイリスト数順）, f（投稿日時順） default, l（動画の長さ順）
	// mylist_search
	// c(人気順), i(動画数), n(更新順), s(適合率)
	if (_type === 'tag' || _type === 'keyword') {
		switch (_sort) {
			case 'view':
				url += 'sort=v' + '&';
			break;
			case 'post':
				url += 'sort=n' + '&';
			break;
			case 'comment':
				url += 'sort=r' + '&';
			break;
			case 'mylist':
				url += 'sort=m' + '&';
			break;
			case 'upload':
				url += 'sort=f' + '&';
			break;
			case 'length':
				url += 'sort=l' + '&';
			break;
		}
	} else if (_type === 'mylist') {
		switch (_sort) {
			case 'popularity':
				url += 'sort=c' + '&';
			break;
			case 'movie':
				url += 'sort=i' + '&';
			break;
			case 'update':
				url += 'sort=n' + '&';
			break;
			case 'match':
				url += 'sort=s' + '&';
			break;
		}
	} else {
		url += 'sort=f' + '&';
	}

	// order:
	// d（降順） default, a（昇順）
	switch (_order) {
		case 'asc':
			url += 'order=a' + '&';
		break;
		case 'desc':
			url += 'order=d' + '&';
		break;
		default:
			url += 'order=d' + '&';
		break;
	}

	var callback = function(_text) {
		var regexp = /<td style=\"background:url\(\'http:\/\/res\.nimg\.jp\/img\/common\/thumb\/split_line\.png\'\) no\-repeat bottom left; padding-bottom:6px;\">(.|\n|\r)*?<\/td>/g;
		var temp = {'text': '', 'date': 0, 'url': ''};
		_text = _text.match(regexp);
		if (_text) {
			for (var i = 0, length = _text.length; i < length; i++) {
				/<strong>(.*?)<\/strong>/.exec(_text[i]);
				temp.date = new Date((RegExp.$1).replace(/日/, '').replace(/年|月/g, '/')) | 0;
				/<a href="(.*?)".*?>(.*?)<\/a>/.exec(_text[i]);
				temp.url = 'http://www.nicovideo.jp/' + RegExp.$1;
				temp.text = RegExp.$2;
				/<p class="vinfo_description".*?>(.*?)<\/p>/.exec(_text[i]);
				temp.text += RegExp.$1;
				// send(channel, temp.text + ' [URL]' + temp.url);
				log(temp.text + ' [URL]' + temp.url);
			}
		}
	}
	getText(url, 'GET', callback)
	return url;
}

function getTweets(_keyword) {
	var url = 'http://search.twitter.com/search.json?q=' + _keyword;
	getText(url, 'HEAD', sendTweets, sendTweets);
}

function sendTweets(_text) {
	var json = JSON.parse(_text);
	json = json['results'];
	for (var i = 0, length = json.length; i < length; i++) {
		// tweet.push(json[i]['text']);
		log((new Date(json[i]['created_at']))|0);
		// send(channel, tweets[i]);
	}	
}

function getText(_url, _method, _callback, _callback2) {
	if (_url === undefined || _method === undefined ) {
		log('パラメータが不足しています。');
		return;
	}
	var axo = XMLHttpRequest();
	axo.onreadystatechange = function() {
		if (axo.readyState == 4) {
			try {
				if (_method == 'GET') {
					if (typeof _callback === 'function') {
						_callback(unescape(encodeCharset(axo).replace(/\\u/g, '%u')));
					}
				} else if (_method == 'HEAD') {
					var regexp = /(text\/\w+|application\/(atom(cat|svc)?\+xml|json))/;
					var length_content = axo.getResponseHeader('Content-Length');
					// log(axo.getAllResponseHeaders());
					if (regexp.exec(axo.getResponseHeader('Content-Type'))) {
						getText(_url, 'GET', _callback);
					} else if (length_content) {
						if (typeof _callback2 === 'function') {
							// ファイルサイズ
							_callback2(getStringFilesize(length_content));
						}
					}
				}
			} catch (e) {
				_callback2(e.message);
			} finally {
				axo.onreadystatechange = new Function();/*メモリリーク回避*/
			}
		}
	}
	try {
		axo.open(_method, _url, true);
		if (_method == 'GET') {
			// axo.setRequestHeader('Range','bytes=0-32768');/*Range Headerで分割ダウンロード*/
			axo.setRequestHeader('User-Agent','Mozilla/5.0 (compatible; url.js@limechat;)');
		}
		axo.send('');
	} catch (e) {
		axo.onreadystatechange = new Function();/*メモリリーク回避*/
		_callback2(e.message);
	}
}

/**
 @description あらかじめヘッダーでGETしていいものか確認.
 @return ActiveXObject(XMLHTTP) Objectを返します。.
 */
function XMLHttpRequest() {
	var progIDs = [
		'Msxml2.ServerXMLHTTP.6.0',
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
			return new ActiveXObject(progIDs[i]);
		} catch (e) {
			if (i == progIDs.length - 1)
				log('XMLHTTPが使用できません。');
		}
	}
}

/**
 @description 数値をbyte単位にして返します.
 @param {Number} _byte 変換したい数値.
 @return {Number} 変換された数値.
 */
function getStringFilesize(_byte) {
	if (_byte > 1023) {
		if (_byte > 1048575) {
				if (_byte > 1073741823) {
					return (_byte/1073741824|0) + 'GB';
				}
			return (_byte/1048576|0) + 'MB';
		}
		return (_byte/1024|0) + 'KB';
	}
	return (_byte|0) + 'Byte';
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

return property;
})();

/*
    json2.js
    2011-10-19
    See http://www.JSON.org/js.html
*/

var JSON;
if (!JSON) {
    JSON = {};
}

(function () {
    'use strict';

    function f(n) {
        // Format integers to have at least two digits.
        return n < 10 ? '0' + n : n;
    }

    if (typeof Date.prototype.toJSON !== 'function') {

        Date.prototype.toJSON = function (key) {

            return isFinite(this.valueOf())
                ? this.getUTCFullYear()     + '-' +
                    f(this.getUTCMonth() + 1) + '-' +
                    f(this.getUTCDate())      + 'T' +
                    f(this.getUTCHours())     + ':' +
                    f(this.getUTCMinutes())   + ':' +
                    f(this.getUTCSeconds())   + 'Z'
                : null;
        };

        String.prototype.toJSON      =
            Number.prototype.toJSON  =
            Boolean.prototype.toJSON = function (key) {
                return this.valueOf();
            };
    }

    var cx = /[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
        escapable = /[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
        gap,
        indent,
        meta = {    // table of character substitutions
            '\b': '\\b',
            '\t': '\\t',
            '\n': '\\n',
            '\f': '\\f',
            '\r': '\\r',
            '"' : '\\"',
            '\\': '\\\\'
        },
        rep;


    function quote(string) {

// If the string contains no control characters, no quote characters, and no
// backslash characters, then we can safely slap some quotes around it.
// Otherwise we must also replace the offending characters with safe escape
// sequences.

        escapable.lastIndex = 0;
        return escapable.test(string) ? '"' + string.replace(escapable, function (a) {
            var c = meta[a];
            return typeof c === 'string'
                ? c
                : '\\u' + ('0000' + a.charCodeAt(0).toString(16)).slice(-4);
        }) + '"' : '"' + string + '"';
    }


    function str(key, holder) {

// Produce a string from holder[key].

        var i,          // The loop counter.
            k,          // The member key.
            v,          // The member value.
            length,
            mind = gap,
            partial,
            value = holder[key];

// If the value has a toJSON method, call it to obtain a replacement value.

        if (value && typeof value === 'object' &&
                typeof value.toJSON === 'function') {
            value = value.toJSON(key);
        }

// If we were called with a replacer function, then call the replacer to
// obtain a replacement value.

        if (typeof rep === 'function') {
            value = rep.call(holder, key, value);
        }

// What happens next depends on the value's type.

        switch (typeof value) {
        case 'string':
            return quote(value);

        case 'number':

// JSON numbers must be finite. Encode non-finite numbers as null.

            return isFinite(value) ? String(value) : 'null';

        case 'boolean':
        case 'null':

// If the value is a boolean or null, convert it to a string. Note:
// typeof null does not produce 'null'. The case is included here in
// the remote chance that this gets fixed someday.

            return String(value);

// If the type is 'object', we might be dealing with an object or an array or
// null.

        case 'object':

// Due to a specification blunder in ECMAScript, typeof null is 'object',
// so watch out for that case.

            if (!value) {
                return 'null';
            }

// Make an array to hold the partial results of stringifying this object value.

            gap += indent;
            partial = [];

// Is the value an array?

            if (Object.prototype.toString.apply(value) === '[object Array]') {

// The value is an array. Stringify every element. Use null as a placeholder
// for non-JSON values.

                length = value.length;
                for (i = 0; i < length; i += 1) {
                    partial[i] = str(i, value) || 'null';
                }

// Join all of the elements together, separated with commas, and wrap them in
// brackets.

                v = partial.length === 0
                    ? '[]'
                    : gap
                    ? '[\n' + gap + partial.join(',\n' + gap) + '\n' + mind + ']'
                    : '[' + partial.join(',') + ']';
                gap = mind;
                return v;
            }

// If the replacer is an array, use it to select the members to be stringified.

            if (rep && typeof rep === 'object') {
                length = rep.length;
                for (i = 0; i < length; i += 1) {
                    if (typeof rep[i] === 'string') {
                        k = rep[i];
                        v = str(k, value);
                        if (v) {
                            partial.push(quote(k) + (gap ? ': ' : ':') + v);
                        }
                    }
                }
            } else {

// Otherwise, iterate through all of the keys in the object.

                for (k in value) {
                    if (Object.prototype.hasOwnProperty.call(value, k)) {
                        v = str(k, value);
                        if (v) {
                            partial.push(quote(k) + (gap ? ': ' : ':') + v);
                        }
                    }
                }
            }

// Join all of the member texts together, separated with commas,
// and wrap them in braces.

            v = partial.length === 0
                ? '{}'
                : gap
                ? '{\n' + gap + partial.join(',\n' + gap) + '\n' + mind + '}'
                : '{' + partial.join(',') + '}';
            gap = mind;
            return v;
        }
    }

// If the JSON object does not yet have a stringify method, give it one.

    if (typeof JSON.stringify !== 'function') {
        JSON.stringify = function (value, replacer, space) {

// The stringify method takes a value and an optional replacer, and an optional
// space parameter, and returns a JSON text. The replacer can be a function
// that can replace values, or an array of strings that will select the keys.
// A default replacer method can be provided. Use of the space parameter can
// produce text that is more easily readable.

            var i;
            gap = '';
            indent = '';

// If the space parameter is a number, make an indent string containing that
// many spaces.

            if (typeof space === 'number') {
                for (i = 0; i < space; i += 1) {
                    indent += ' ';
                }

// If the space parameter is a string, it will be used as the indent string.

            } else if (typeof space === 'string') {
                indent = space;
            }

// If there is a replacer, it must be a function or an array.
// Otherwise, throw an error.

            rep = replacer;
            if (replacer && typeof replacer !== 'function' &&
                    (typeof replacer !== 'object' ||
                    typeof replacer.length !== 'number')) {
                throw new Error('JSON.stringify');
            }

// Make a fake root object containing our value under the key of ''.
// Return the result of stringifying the value.

            return str('', {'': value});
        };
    }


// If the JSON object does not yet have a parse method, give it one.

    if (typeof JSON.parse !== 'function') {
        JSON.parse = function (text, reviver) {

// The parse method takes a text and an optional reviver function, and returns
// a JavaScript value if the text is a valid JSON text.

            var j;

            function walk(holder, key) {

// The walk method is used to recursively walk the resulting structure so
// that modifications can be made.

                var k, v, value = holder[key];
                if (value && typeof value === 'object') {
                    for (k in value) {
                        if (Object.prototype.hasOwnProperty.call(value, k)) {
                            v = walk(value, k);
                            if (v !== undefined) {
                                value[k] = v;
                            } else {
                                delete value[k];
                            }
                        }
                    }
                }
                return reviver.call(holder, key, value);
            }


// Parsing happens in four stages. In the first stage, we replace certain
// Unicode characters with escape sequences. JavaScript handles many characters
// incorrectly, either silently deleting them, or treating them as line endings.

            text = String(text);
            cx.lastIndex = 0;
            if (cx.test(text)) {
                text = text.replace(cx, function (a) {
                    return '\\u' +
                        ('0000' + a.charCodeAt(0).toString(16)).slice(-4);
                });
            }

// In the second stage, we run the text against regular expressions that look
// for non-JSON patterns. We are especially concerned with '()' and 'new'
// because they can cause invocation, and '=' because it can cause mutation.
// But just to be safe, we want to reject all unexpected forms.

// We split the second stage into 4 regexp operations in order to work around
// crippling inefficiencies in IE's and Safari's regexp engines. First we
// replace the JSON backslash pairs with '@' (a non-JSON character). Second, we
// replace all simple value tokens with ']' characters. Third, we delete all
// open brackets that follow a colon or comma or that begin the text. Finally,
// we look to see that the remaining characters are only whitespace or ']' or
// ',' or ':' or '{' or '}'. If that is so, then the text is safe for eval.

            if (/^[\],:{}\s]*$/
                    .test(text.replace(/\\(?:["\\\/bfnrt]|u[0-9a-fA-F]{4})/g, '@')
                        .replace(/"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g, ']')
                        .replace(/(?:^|:|,)(?:\s*\[)+/g, ''))) {

// In the third stage we use the eval function to compile the text into a
// JavaScript structure. The '{' operator is subject to a syntactic ambiguity
// in JavaScript: it can begin a block or an object literal. We wrap the text
// in parens to eliminate the ambiguity.

                j = eval('(' + text + ')');

// In the optional fourth stage, we recursively walk the new structure, passing
// each name/value pair to a reviver function for possible transformation.

                return typeof reviver === 'function'
                    ? walk({'': j}, '')
                    : j;
            }

// If the text is not JSON parseable, then a SyntaxError is thrown.

            throw new SyntaxError('JSON.parse');
        };
    }
}());
