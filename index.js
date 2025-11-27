let questions = [
  "What is the capital of India?",
  "Which planet is called the Red Planet?",
  "What is 10 + 5?",
  "Which language is used for styling web pages?",
  "Which animal is the largest mammal?"
];

let answers = [
  "delhi",
  "mars",
  "15",
  "css",
  "blue whale"
];

let score = 0;

for (let i = 0; i < questions.length; i++) {

  let userInput = prompt(questions[i]);

  
  if (userInput === null) {
    alert("You skipped this question.");
    continue;
  }

  userInput = userInput.toLowerCase().trim();

 
  if (userInput === answers[i]) {
    alert("Correct answer!");
    score = score + 1;  
  } else {
    alert("Wrong answer! The correct answer is: " + answers[i]);
  }
}


alert("Quiz Finished!\nYour score is: " + score + " out of " + questions.length);
