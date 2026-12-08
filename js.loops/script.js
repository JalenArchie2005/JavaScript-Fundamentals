console.log("Loops workbook connected");
const output = document.getElementById("output");
const runBtn = document.getElementById("runBtn");
runBtn.addEventListener("click", function () {
  output.innerHTML = "";
  for (let number = 1; number <= 5; number++) {
    output.innerHTML += `<p>Checkpoint ${number}</p>`;
  }
});

for (let number = 2; number <= 10; number += 2) {
  output.innerHTML += `<p>Even number: ${number}</p>`;
}
let attempts = 1;
while (attempts <= 4) {
  output.innerHTML += `<p>Attempt ${attempts}</p>`;
  attempts++;
}

for (let number = 1; number <= 8; number++) {
  if (number === 4) {
    break;
  }
  output.innerHTML += `<p>Checked ${number}</p>`;
}

for (let number = 1; number <= 10; number++) {
  if (number % 3 === 0) {
  }
  output.innerHTML += `<p>Allowed: ${number}</p>`;
}

for (let number = 1; number <= 15; number++) {
  if (number === 11) break;
  if (number % 4 === 0) continue;
  output.innerHTML += `<p>Processed ${number}</p>`;
}
