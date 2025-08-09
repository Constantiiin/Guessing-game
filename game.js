function getRandomMessage(outcome) {
  const winMessages = [
    "🎉 You win!",
    "🔥 Crushed it!",
    "🏆 Big brain!",
    "👏 Nice one!",
  ];
  const highMessages = [
    "⬇ Too high!",
    "🚀 Lower!",
    "☀ Careful, too high!",
    "📉 Go down!",
  ];
  const lowMessages = ["⬆ Too low!", "🌱 Higher!", "📈 Aim up!", "🔝 Go up!"];

  let responses;

  switch (outcome) {
    case "win":
      responses = winMessages;
      break;
    case "high":
      responses = highMessages;
      break;
    case "low":
      responses = lowMessages;
      break;
    default:
      responses = ["🤖 Error. Try again."];
  }

  return responses[Math.floor(Math.random() * responses.length)];
}

function getValidatedInput(attemptsLeft) {
  const input = prompt(`Enter 1–100. Tries left: ${attemptsLeft}`);
  if (input === null) return { type: "cancel" };

  const guess = Number(input);
  if (isNaN(guess) || !Number.isInteger(guess) || guess < 1 || guess > 100) {
    alert("Only whole numbers 1–100! ❌");
    console.log("❌ Invalid input");
    return { type: "invalid" };
  }

  return { type: "valid", value: guess };
}

function game() {
  alert("Open the console to see hints! (Ctrl+Shift+J or Cmd+Opt+J)");
  const randomNumber = Math.floor(Math.random() * 100 + 1);
  const play = confirm("🤖 Guess my number (1–100). You have 10 tries!");

  if (!play) {
    alert("You gave up. ☠️");
    return;
  }

  for (let i = 10; i > 0; i--) {
    const result = getValidatedInput(i);
    if (result.type === "cancel") {
      alert("🚪 Walked away...");
      return;
    }
    if (result.type === "invalid") {
      i++; // doesn’t count as a try
      continue;
    }

    const guess = result.value;

    if (guess === 69) {
      alert("🎉 Meme number! AI explodes!");
      console.log(`AI fried! The number was ${randomNumber}`);
      break;
    }

    if (guess === randomNumber) {
      const msg = getRandomMessage("win");
      alert(msg);
      console.log(msg);
      break;
    } else if (guess > randomNumber) {
      console.log(getRandomMessage("high"));
    } else {
      console.log(getRandomMessage("low"));
    }
  }

  if (confirm("🔁 Play again?")) game();
  else {
    alert("👋 Bye!");
    console.log("👋 Bye!");
  }
}

game();
