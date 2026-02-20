const questions = [
{question:"Which language runs in browser?",answers:[
{text:"Java",correct:false},
{text:"C",correct:false},
{text:"JavaScript",correct:true},
{text:"Python",correct:false}]},

{question:"What does CSS stand for?",answers:[
{text:"Computer Style Sheets",correct:false},
{text:"Cascading Style Sheets",correct:true},
{text:"Creative Style System",correct:false},
{text:"Colorful Style Sheet",correct:false}]},

{question:"HTML stands for?",answers:[
{text:"Hyper Text Markup Language",correct:true},
{text:"High Text Machine Language",correct:false},
{text:"Hyperlinks Text Mark Language",correct:false},
{text:"Home Tool Markup Language",correct:false}]},

{question:"Which is not a programming language?",answers:[
{text:"Python",correct:false},
{text:"HTML",correct:true},
{text:"Java",correct:false},
{text:"C++",correct:false}]},

{question:"Which company developed Java?",answers:[
{text:"Microsoft",correct:false},
{text:"Sun Microsystems",correct:true},
{text:"Google",correct:false},
{text:"Apple",correct:false}]},

{question:"Which symbol is used for comments in JS?",answers:[
{text:"//",correct:true},
{text:"##",correct:false},
{text:"<!-- -->",correct:false},
{text:"**",correct:false}]},

{question:"Which CSS property changes text color?",answers:[
{text:"font-style",correct:false},
{text:"color",correct:true},
{text:"text-align",correct:false},
{text:"background",correct:false}]},

{question:"Which keyword declares variable in JS?",answers:[
{text:"int",correct:false},
{text:"var",correct:true},
{text:"string",correct:false},
{text:"letvar",correct:false}]},

{question:"Which tag inserts image?",answers:[
{text:"<img>",correct:true},
{text:"<image>",correct:false},
{text:"<src>",correct:false},
{text:"<pic>",correct:false}]},

{question:"Which method prints in console?",answers:[
{text:"print()",correct:false},
{text:"console.log()",correct:true},
{text:"echo()",correct:false},
{text:"write()",correct:false}]}
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const progressBar = document.getElementById("progress");
const timeDisplay = document.getElementById("time");

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timer;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    showQuestion();
}

function showQuestion(){
    resetState();
    startTimer();

    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerText = currentQuestion.question;

    currentQuestion.answers.forEach(answer=>{
        const button = document.createElement("button");
        button.innerText = answer.text;
        button.onclick = ()=> selectAnswer(answer.correct, button);
        answerButtons.appendChild(button);
    });

    updateProgress();
}

function resetState(){
    nextButton.style.display="none";
    answerButtons.innerHTML="";
    clearInterval(timer);
    timeLeft=15;
    timeDisplay.innerText=timeLeft;
}

function startTimer(){
    timer=setInterval(()=>{
        timeLeft--;
        timeDisplay.innerText=timeLeft;

        if(timeLeft<=0){
            clearInterval(timer);
            nextButton.style.display="block";
            disableButtons();
        }
    },1000);
}

function selectAnswer(correct,button){
    clearInterval(timer);

    if(correct){
        button.classList.add("correct");
        score++;
    }else{
        button.classList.add("wrong");
    }

    disableButtons();
    nextButton.style.display="block";
}

function disableButtons(){
    Array.from(answerButtons.children).forEach(btn=>{
        btn.disabled=true;
    });
}

function updateProgress(){
    let progressPercent=((currentQuestionIndex)/questions.length)*100;
    progressBar.style.width=progressPercent+"%";
}

nextButton.addEventListener("click",()=>{
    currentQuestionIndex++;
    if(currentQuestionIndex<questions.length){
        showQuestion();
    }else{
        showScore();
    }
});

function showScore(){
    resetState();
    questionElement.innerText=`You scored ${score} out of ${questions.length}!`;
    progressBar.style.width="100%";
    nextButton.innerText="Restart";
    nextButton.style.display="block";
    nextButton.onclick=startQuiz;
}

startQuiz();
