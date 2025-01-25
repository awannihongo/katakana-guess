export type Column = {
	base: [string, string][];
	dakuten: [string, string][];
	handakuten: [string, string][];
	yoon: [string, string][];
	dakutenYoon: [string, string][];
	handakutenYoon: [string, string][];
};

export const column: Column = {
	base: [
		// A
		['ア', 'a'],
		['イ', 'i'],
		['ウ', 'u'],
		['エ', 'e'],
		['オ', 'o'],

		// K
		['カ', 'ka'],
		['キ', 'ki'],
		['ク', 'ku'],
		['ケ', 'ke'],
		['コ', 'ko'],

		// S
		['サ', 'sa'],
		['シ', 'shi'],
		['ス', 'su'],
		['セ', 'se'],
		['ソ', 'so'],

		// T
		['タ', 'ta'],
		['チ', 'chi'],
		['ツ', 'tsu'],
		['テ', 'te'],
		['ト', 'to'],

		// N
		['ナ', 'na'],
		['ニ', 'ni'],
		['ヌ', 'nu'],
		['ネ', 'ne'],
		['ノ', 'no'],

		// H
		['ハ', 'ha'],
		['ヒ', 'hi'],
		['フ', 'fu'],
		['ヘ', 'he'],
		['ホ', 'ho'],

		// M
		['マ', 'ma'],
		['ミ', 'mi'],
		['ム', 'mu'],
		['メ', 'me'],
		['モ', 'mo'],

		// Y
		['ヤ', 'ya'],
		['ユ', 'yu'],
		['ヨ', 'yo'],

		// R
		['ラ', 'ra'],
		['リ', 'ri'],
		['ル', 'ru'],
		['レ', 're'],
		['ロ', 'ro'],

		// W
		['ワ', 'wa'],
		['ヰ', 'wi'],
		['ヱ', 'we'],
		['ヲ', 'wo'],

		// N
		['ン', 'n']
	],
	dakuten: [
		// K + dakuten
		['ガ', 'ga'],
		['ギ', 'gi'],
		['グ', 'gu'],
		['ゲ', 'ge'],
		['ゴ', 'go'],

		// S + dakuten
		['ザ', 'za'],
		['ジ', 'ji'],
		['ズ', 'zu'],
		['ゼ', 'ze'],
		['ゾ', 'zo'],

		// T + dakuten
		['ダ', 'da'],
		['ヂ', 'ji'],
		['ヅ', 'zu'],
		['デ', 'de'],
		['ド', 'do'],

		// H + dakuten
		['バ', 'ba'],
		['ビ', 'bi'],
		['ブ', 'bu'],
		['ベ', 'be'],
		['ボ', 'bo']
	],
	handakuten: [
		// H + handakuten
		['パ', 'pa'],
		['ピ', 'pi'],
		['プ', 'pu'],
		['ペ', 'pe'],
		['ポ', 'po']
	],
	yoon: [
		// K + yōon
		['キャ', 'kya'],
		['キュ', 'kyu'],
		['キョ', 'kyo'],

		// S + yōon
		['シャ', 'sha'],
		['シュ', 'shu'],
		['ショ', 'sho'],

		// T + yōon
		['チャ', 'cha'],
		['チュ', 'chu'],
		['チョ', 'cho'],

		// N + yōon
		['ニャ', 'nya'],
		['ニュ', 'nyu'],
		['ニョ', 'nyo'],

		// H + yōon
		['ヒャ', 'hya'],
		['ヒュ', 'hyu'],
		['ヒョ', 'hyo'],

		// M + yōon
		['ミャ', 'mya'],
		['ミュ', 'myu'],
		['ミョ', 'myo'],

		// R + yōon
		['リャ', 'rya'],
		['リュ', 'ryu'],
		['リョ', 'ryo']
	],
	dakutenYoon: [
		// K + dakuten + yōon
		['ギャ', 'gya'],
		['ギュ', 'gyu'],
		['ギョ', 'gyo'],

		// S + dakuten + yōon
		['ジャ', 'ja'],
		['ジュ', 'ju'],
		['ジョ', 'jo'],

		// T + dakuten + yōon
		['ヂャ', 'dya'],
		['ヂュ', 'dyu'],
		['ヂョ', 'dyo'],

		// H + dakuten + yōon
		['ビャ', 'bya'],
		['ビュ', 'byu'],
		['ビョ', 'byo']
	],
	handakutenYoon: [
		// H + handakuten + yōon
		['ピャ', 'pya'],
		['ピュ', 'pyu'],
		['ピョ', 'pyo']
	]
};

export const filterColumn = (daku: boolean, handa: boolean, yoon: boolean) => {
	let characters = [...column.base];

	if (daku) {
		characters = characters.concat(column.dakuten);
	}

	if (handa) {
		characters = characters.concat(column.handakuten);
	}

	if (yoon) {
		characters = characters.concat(column.yoon);
	}

	if (daku && yoon) {
		characters = characters.concat(column.dakutenYoon);
	}

	if (handa && yoon) {
		characters = characters.concat(column.handakutenYoon);
	}

	const katakana2roman = new Map(characters);

	return {
		katakana2roman,
		keys: Array.from(katakana2roman.keys()),
		values: Array.from(katakana2roman.values())
	};
};
