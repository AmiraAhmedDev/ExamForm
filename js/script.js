class Question {
    constructor(questionid, questiontitle, queopt1, queopt2, queopt3, answer) {
        this.questionid = questionid;
        this.questiontitle = questiontitle;
        this.queopt1 = queopt1;
        this.queopt2 = queopt2;
        this.queopt3 = queopt3;
        this.answer = answer;
    }
}

// All your questions
var q1 = new Question("q1", "What does HTML stand for?", "Hyper Text Markup Language", "Hyperlink Textual Model Language", "Home Tool Markup Language", "Hyper Text Markup Language");
var q2 = new Question("q2", "Which element is used for the largest heading?", "h6", "h1", "head", "h1");
var q3 = new Question("q3", "What is the correct HTML element for creating a hyperlink?", "a", "link", "href", "a");
var q4 = new Question("q4", "Which element is used to define an unordered list?", "ul", "ol", "li", "ul");
var q5 = new Question("q5", "Which attribute specifies an alternate text for an image?", "alt", "src", "title", "alt");
var q6 = new Question("q6", "Which element is used to embed a video in an HTML page?", "media", "video", "movie", "video");
var q7 = new Question("q7", "What does CSS stand for?", "Cascading Style Sheets", "Creative Style System", "Computer Style Syntax", "Cascading Style Sheets");
var q8 = new Question("q8", "Which property is used to change the background color of an element?", "color", "bgcolor", "background-color", "background-color");
var q9 = new Question("q9", "How do you select an element with the id 'header'?", ".header", "#header", "header", "#header");
var q10 = new Question("q10", "Which property is used to change the font of an element?", "font-style", "font-weight", "font-family", "font-family");
var q11 = new Question("q11", "Which property controls the space between an element's content and its border?", "margin", "padding", "spacing", "padding");
var q12 = new Question("q12", "How do you make text bold in CSS?", "font-weight: bold;", "text-style: bold;", "font: bold;", "font-weight: bold;");
var q13 = new Question("q13", "Which keyword is used to declare a variable that can be reassigned?", "const", "var", "let", "let");
var q14 = new Question("q14", "What is the correct syntax for a single-line comment in JavaScript?", "\\ comment", "/* comment */", "// comment", "// comment");
var q15 = new Question("q15", "Which operator is used for strict equality (checks both value and type)?", "= =", "=", "= = =", "= = =");
var q16 = new Question("q16", "How do you call a function named 'myFunction'?", "call myFunction();", "myFunction()", "function.myFunction()", "myFunction()");
var q17 = new Question("q17", "Which method converts a JSON string into a JavaScript object?", "JSON.stringify()", "JSON.parse()", "JSON.object()", "JSON.parse()");
var q18 = new Question("q18", "What is the result of '2' + 2 in JavaScript?", "4", "22", "Error", "22");
var q19 = new Question("q19", "Which method is used to select an HTML element by its ID?", "getElementByName()", "querySelector()", "getElementById()", "getElementById()");
var q20 = new Question("q20", "What will `typeof true` return?", "boolean", "string", "number", "boolean");

var questionsarr = [q1, q2, q3, q4, q5, q6, q7, q8, q9, q10, q11, q12, q13, q14, q15, q16, q17, q18, q19, q20];

var randomQuestions = questionsarr.sort(() => 0.5 - Math.random()).slice(0, 15);

var outputtext = "";
for (quest of randomQuestions) {
    outputtext += `
     <div class="question">
         <h2 class="questiontitle"> ${quest.questiontitle} </h2>
         <input type="radio" name="${quest.questionid}" value="${quest.queopt1}"> ${quest.queopt1} 
         <input type="radio" name="${quest.questionid}" value="${quest.queopt2}"> ${quest.queopt2} 
         <input type="radio" name="${quest.questionid}" value="${quest.queopt3}"> ${quest.queopt3}
     </div>
     `;
}

document.getElementById("questions").innerHTML = outputtext;

document.forms["form1"].addEventListener("submit", function (e) {
    e.preventDefault();
    checkreult();
});

function checkreult() {
    var score = 0;
    for (quest of randomQuestions) {
        var selectedOption = document.querySelector(`input[name="${quest.questionid}"]:checked`);
        if (selectedOption) {
            var userAns = selectedOption.value
            if (userAns == quest.answer) {
                score++;
            }
        }
    }

    var quizContainer = document.querySelector(".Questions");
    if (quizContainer) {
        quizContainer.style.display = 'none';
    }

    var result = document.getElementById("result");
    result.classList.add("result");

    if (score >= randomQuestions.length / 2) {
        result.innerHTML = "Your score is " + score + " & You are good";
        result.style.color = "#67C090";

    } else {
        result.innerHTML = "Your score is " + score + " & Try again";
        result.style.color = "#660B05";
    }
}

const timerElement = document.getElementById('timer'); 
let timeLeft = 2 * 60; 
let timerInterval; 

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `Time left: ${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function endExam() {
    clearInterval(timerInterval); 
    alert("Time's up!"); 
    checkreult();
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        timerElement.innerText = formatTime(timeLeft);
        if (timeLeft <= 0) {
            endExam();
        }
    }, 1000); 
}
startTimer()