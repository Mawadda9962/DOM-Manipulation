// Questions Array
const questions = [

{
    question: "Which animal is known as the King of the Jungle?",
    options: ["Tiger", "Lion", "Elephant", "Bear"],
    correctAnswer: 1 
},

{
    question: "Which animal is the largest mammal in the world?",
    options: ["Elephant", "Blue Whale", "Giraffe", "Shark"],
    correctAnswer: 1
},

{
    question: "Which bird cannot fly?",
    options: ["Eagle", "Parrot", "Penguin", "Sparrow"],
    correctAnswer: 2
},

{
     question: "Which animal is famous for changing its colors?",
    options: ["Snake", "Chameleon", "Frog", "Rabbit"],
    correctAnswer: 1
},

{
      question: "Which animal is the fastest land animal?",
    options: ["Horse", "Cheetah", "Leopard", "Kangaroo"],
    correctAnswer: 1

}

];

//Create Element
const quizContainer = document.getElementById("quizContainer");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");
const resultDisplay = document.getElementById("resultDisplay");

let submitted = false;

// Load Questions
function loadQuestions(){

    quizContainer.innerHTML="";
    resultDisplay.textContent="";
    submitted=false;

    questions.forEach(function(question,index){

        const card=document.createElement("div");
        card.classList.add("question-card");
        card.dataset.questionIndex=index;

        const title=document.createElement("h3");
        title.textContent=(index+1)+". "+question.question;

        card.appendChild(title);

        question.options.forEach(function(option,optionIndex){

            const optionDiv=document.createElement("div");

            optionDiv.classList.add("option");

            optionDiv.dataset.optionIndex=optionIndex;

            optionDiv.textContent=option;

            card.appendChild(optionDiv);

        });

        quizContainer.appendChild(card);

    });

}

loadQuestions();


// Event Delegation
quizContainer.addEventListener("click",function(event){

    if(submitted){
        return;
    }

    if(event.target.classList.contains("option")){

        const card=event.target.parentElement;

        const questionIndex=parseInt(card.dataset.questionIndex);

        const optionIndex=parseInt(event.target.dataset.optionIndex);

        selectAnswer(questionIndex,optionIndex);

    }

});


// Select Answer
function selectAnswer(questionIndex,optionIndex){

    const card=document.querySelectorAll(".question-card")[questionIndex];

    const options=card.querySelectorAll(".option");

    options.forEach(function(option){

        option.classList.remove("selected");

    });

    options[optionIndex].classList.add("selected");

}


// Submit Quiz
function submitQuiz(){

    let score=0;

    const cards=document.querySelectorAll(".question-card");

    cards.forEach(function(card,index){

        const selected=card.querySelector(".selected");

        if(selected==null){

            card.classList.add("incorrect");

            return;

        }

        const selectedIndex=parseInt(selected.dataset.optionIndex);

        const correctIndex=questions[index].correctAnswer;

        const options=card.querySelectorAll(".option");

        options[correctIndex].classList.add("correct-answer");

        if(selectedIndex===correctIndex){

            score++;

            card.classList.add("correct");

        }
        else{

            card.classList.add("incorrect");

        }

    });

    resultDisplay.textContent="You scored "+score+" out of "+questions.length+"!";

    submitted=true;

}

submitBtn.addEventListener("click",submitQuiz);


// Reset Quiz
function resetQuiz(){

    loadQuestions();

}

resetBtn.addEventListener("click",resetQuiz);