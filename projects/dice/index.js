function startGame() {
    let times = prompt("How many times do you want to play?");
    times = parseInt(times);

    if (isNaN(times) || times <= 0) {
        alert("Please enter a number.");
        return;
    }

    let balance = 0;

    for (let i = 1; i <= times; i++) {

        // Generate random dice values 1–6
        let roll1 = Math.floor(Math.random() * 6) + 1;
        let roll2 = Math.floor(Math.random() * 6) + 1;
        let total = roll1 + roll2;

        // Update dice images
        document.getElementById("dice1").src = `images/dice${roll1}.png`;
        document.getElementById("dice2").src = `images/dice${roll2}.png`;

        // Show round results
        document.getElementById("roundResult").innerHTML =
            `Roll ${i}: ${roll1} + ${roll2} = ${total}`;

        // Win/Lose logic
        if (total >= 9) {
            balance += 5;
        } else if (total <= 5) {
            balance -= 5;
        }

    }

    // Final message after loop finishes
    let resultMsg = "";

    if (balance > 0) {
        resultMsg = `🎉 You finished with +$${balance}! Well done!`;
    } else if (balance < 0) {
        resultMsg = `😢 You lost $${Math.abs(balance)} overall.`;
    } else {
        resultMsg = `😐 You broke even! No money gained or lost.`;
    }

    document.getElementById("finalResult").innerHTML = resultMsg;
}
