if (condition) {
  // block of code to be executed if the condition is true
}

let score = 8;
const result = document.querySelector("#result");
const runBtn = document.querySelector("#runBtn");

runBtn.addEventListener("click", function () {
  if (score >= 5) {
    result.textContent = "No badge earned yet.";
  } else {
    result.textContent = "Badge unlocked!";
  }
});

if (condition) {
  // block of code to be executed if the condition is true
} else {
  // block of code to be executed if the condition is false
}

runBtn.addEventListener("click", function () {
  if (score >= 9) {
    result.textContent = "Expert investigator";
  } else if (score >= 5) {
    result.textContent = "Junior investigator";
  } else {
    result.textContent = "Keep practicing";
  }
});

let hasPass = true;

runBtn.addEventListener("click", function () {
  const message = hasPass ? "Access granted" : "Access denied";
  result.textContent = message;
});

switch (expression) {
  case x:
    // code block
    break;
  case y:
    // code block
    break;
  default:
  // code block
}

runBtn.addEventListener("click", function () {
  let clueType = "key";
  let message;
  switch (clueType) {
    case "key":
      message = "Check the locked cabinet.";
      break;
    case "note":
      message = "Read the handwritten clue.";
      break;
    default:
      message = "Unknown evidence type.";
  }
  result.textContent = message;
});

let hasKey = true;
let doorLocked = true;

runBtn.addEventListener("click", function () {
  const canOpen = hasKey === true;
  result.textContent = "Can open: " + canOpen;
  console.log("Door locked?", doorLocked);
});

let hasCode = false;
runBtn.addEventListener("click", function () {
  const canEnter = (hasKey && hasCode) || !doorLocked;
  result.textContent = "Can enter: " + canEnter;
  result.textContent +=
    hasKey && hasCode
      ? " You can unlock the door."
      : " You cannot unlock the door.";
});
