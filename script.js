function janken(hand) {
	// CPUの手
	// ランダム
	const hands = ['ぐー', 'ちょき', 'ぱー'];
	const CPUHand = hands[Math.floor(Math.random() * hands.length)];

	// 勝敗の判定
	let result;
	let resultColor;
	if (hand === CPUHand) {
		result = 'あいこ';
		resultColor = 'rgb(100, 180, 100)';
	} else if (
		(hand === 'ぐー' && CPUHand === 'ちょき') ||
		(hand === 'ちょき' && CPUHand === 'ぱー') ||
		(hand === 'ぱー' && CPUHand === 'ぐー')
	) {
		result = 'あなたの勝ち！！';
		resultColor = 'rgb(255, 122, 99)';
	} else {
		result = 'お前の負け～～～！！！wwwwwwww<br>出直してこい～～wwwww';
		resultColor = 'rgb(102, 121, 207)';
	}

	// 結果の表示
	const resultElement = document.getElementById('result');
	resultElement.innerHTML = `
    あなた: <span style="font-weight: bold;">${hand}</span> vs CPU: <span style="font-weight: bold;">${CPUHand}</span><br>
    結果: <span style="font-weight: bold; font-size: 2rem; color: ${resultColor};">${result}</span>
  `;
}
