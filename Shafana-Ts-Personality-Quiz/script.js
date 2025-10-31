/*Add your JavaScript here*/
var starScore = 0;
var moonScore = 0;
var sunScore = 0;

var questionsAnswered = 0;

var q1a1 = document.getElementById("q1a1");
var q1a2 = document.getElementById("q1a2");
var q1a3 = document.getElementById("q1a3");

var q2a1 = document.getElementById("q2a1");
var q2a2 = document.getElementById("q2a2");
var q2a3 = document.getElementById("q2a3");

var q3a1 = document.getElementById("q3a1");
var q3a2 = document.getElementById("q3a2");
var q3a3 = document.getElementById("q3a3");

var result = document.getElementById("result");

var restart = document.getElementById("restart");

function updateResult() {
    if (sunScore >= 2) {
      result.innerHTML = "You are a Sun person!"
      console.log("You are a Sun person!");
    }else if (moonScore >= 2) {
      result.innerHTML = "You are a Moon person!"
      console.log("You are a Moon person!");
    }else if (starScore >= 2) {
      result.innerHTML = "You are a Star person!"
      console.log("You are a Star person!")
    }else if (sunScore === 1 && moonScore === 1 && starScore === 1) {
      result.innerHTML = "You are a very multifaceted person!"
      console.log("You are a very multifaceted person!")
    }
}

function sun(){
  sunScore += 1;
  questionsAnswered += 1;

  console.log("questionsAnswered = " + questionsAnswered + " sunScore = " + sunScore);

  if (questionsAnswered == 3) {
     console.log("the quiz is done!!");
        updateResult();
  }
}

function moon(){
  moonScore += 1;
  questionsAnswered += 1;

  console.log("questionsAnswered = " + questionsAnswered + " moonScore = " + moonScore);

  if (questionsAnswered == 3) {
     console.log("the quiz is done!!");
        updateResult();
  }
}

function star(){
  starScore += 1;
  questionsAnswered += 1; 

  console.log("questionsAnswered = " + questionsAnswered + " starScore = " + starScore);

  if (questionsAnswered == 3) {
     console.log("the quiz is done!!");
        updateResult();
  }
}

function restartQuiz(){
  sunScore = 0
  moonScore = 0
  starScore = 0

  questionsAnswered = 0
  
  result.innerHTML = "results will be shown here... but do take the quiz first :)"
}


q1a1.addEventListener("click", sun);
q1a2.addEventListener("click", star);
q1a3.addEventListener("click", moon);

q2a1.addEventListener("click", star);
q2a2.addEventListener("click", sun);
q2a3.addEventListener("click", moon);

q3a1.addEventListener("click", star);
q3a2.addEventListener("click", sun);
q3a3.addEventListener("click", moon);

restart.addEventListener("click", restartQuiz)