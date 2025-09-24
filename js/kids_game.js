const questionEl = document.getElementById('question');
const answerEl = document.getElementById('answer');
const resultEl = document.getElementById('result');
let num1, num2, correctAnswer;

function generateQuestion() {
    num1 = Math.floor(Math.random() * 10) + 1;
    num2 = Math.floor(Math.random() * 10) + 1;
    correctAnswer = num1 + num2;
    questionEl.textContent = `${num1} + ${num2} = ?`;
    answerEl.value = '';
    resultEl.textContent = '';
}

function checkAnswer() {
    const userAnswer = parseInt(answerEl.value);
    if (userAnswer === correctAnswer) {
        resultEl.textContent = 'Chính xác! 🎉';
        resultEl.style.color = 'green';
        setTimeout(generateQuestion, 1500);
    } else {
        resultEl.textContent = 'Sai rồi, thử lại nhé. 🤔';
        resultEl.style.color = 'red';
    }
}

// Bắt đầu game khi tải trang
window.onload = generateQuestion;