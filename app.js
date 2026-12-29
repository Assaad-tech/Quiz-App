const question =document.querySelector("#question");
const choices = document.querySelectorAll(".choice-btn");
const reset= document.querySelector("#reset-btn");
const next=document.querySelector("#next-btn");
const scoreValue=document.querySelector("#score-value");
let index=0;
let score=0;
const questions=[
    {
        question:"What color is the sky on a clear day?",
        choices:[
            "Blue",
            "Green",
            "Red"
        ],
        answer:0
    },
    {
        question:"How many legs does a cat have?",
        choices:[
            "Two",
            "Four",
            "Six"
        ],
        answer:1
    },
    {
        question:"Which planet is known as the Red Planet?",
        choices:[
            "Venus",
            "Mars",
            "Jupiter"
        ],
        answer:1
    },
    {
        question:"What is the largest ocean on Earth?",
        choices:[
            "Atlantic",
            "Indian",
            "Pacific"
        ],
        answer:2
    },
    {
        question:"What is the hardest natural substance?",
        choices:[
            "Iron",
            "Diamond",
            "Quartz"
        ],
        answer:1
    }
];
function showsQuestion(){
    question.textContent=questions[index].question;
    choices[0].textContent=questions[index].choices[0];
    choices[1].textContent=questions[index].choices[1];
    choices[2].textContent=questions[index].choices[2];
    choices.forEach(b=>{
        b.disabled=false;
        b.classList.remove("correct", "wrong")
    });
    next.disabled=true;
    scoreValue.textContent=score;
}
showsQuestion();
choices.forEach((btn, i) => {
    btn.addEventListener("click",function(){
        if(i===questions[index].answer){
            btn.classList.add("correct");
            score+=20;
            scoreValue.textContent=score;
            choices.forEach(b=>{
                b.disabled=true;
            });
            next.disabled=false;
        }
        else {
            btn.classList.toggle("wrong");
            choices[questions[index].answer].classList.add("correct");
            choices.forEach(b=>{
                b.disabled=true;
            });
            next.disabled=false;
        }
    });
});
next.addEventListener("click",function(){
    if(index<questions.length-1){
        index++;
        showsQuestion();
    }
    else{
        next.textContent="Done";
        next.disabled=true;
    }
    
});
reset.addEventListener("click",function(){
    next.textContent=">>";
    index=0;
    score=0;
    showsQuestion();
    
});
