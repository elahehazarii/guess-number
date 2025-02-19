const die1Value = parseInt(document .getElementById("die1").dataset.value);
const die2Value = parseInt(document .getElementById("die2").dataset.value);
const die3Value = parseInt(document .getElementById("die3").dataset.value);

const diceSum = die1Value + die2Value + die3Value;

const resultscontainer = document.getElementById("results");

if (diceSum==guess){

    resultscontainer.innerHTML = 
        "<p> your Guess: " + guess + "</P>" +
        "<p>Dice sum:" + diceSum + "</p>" +
        "<p> congratulations </p>"; 
    
    resultscontainer.classList.add("win");

}


else{
    resultscontainer.innerHTML=
        "<p> your Guess: " + guess + "</p>" +
        "<p>Dice sum: " + diceSum + "</p>" +
        "<p>SORRY you lose </p>";
    resultscontainer.classList.add("lose");


}