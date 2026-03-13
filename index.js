const quotes = [
  "Success comes from hard work.",
  "Never stop learning.",
  "Practice makes perfect.",
  "Believe in yourself."
];


const quotChangers = document.getElementById("quots-changers")
const quotButton = document.getElementById("quot-button")


quotButton.addEventListener("click", function(){
    const takeLength = Math.floor(Math.random() * quotes.length)
    const pick = quotes[takeLength]
    quotChangers.textContent = pick
})