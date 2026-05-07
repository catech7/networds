async function startQuiz(level){

    const response = await fetch('data/quiz.json');

    const data = await response.json();

    const quiz = data[level][0];

    let html = `
        <h2>${quiz.question}</h2>
    `;

    quiz.options.forEach(option => {

        html += `
            <button onclick="checkAnswer('${option}','${quiz.answer}')">
                ${option}
            </button>
        `;
    });

    document.getElementById("quiz-container").innerHTML = html;
}

function checkAnswer(selected, answer){

    if(selected === answer){
        alert("Jawaban Benar!");
    } else {
        alert("Jawaban Salah!");
    }
}