let minusBtn = document.getElementById("minusBtn");
let result = document.getElementById("result");
let plusBtn = document.getElementById("plusBtn");

minusBtn.addEventListener("click", () => {
  if (result.innerText > 0) {
    result.innerText--;
    result.style.color = "red";
  } else {
    alert("Loading");
  }
});
plusBtn.addEventListener("click", () => {
  if (result.innerText < 10) {
    result.innerText++;
    result.style.color = "green";
  } else {
    alert("Loading");
  }
});

// ==================================

let counterUp = document.querySelectorAll(".counterUp");

let arr = Array.from(counterUp);

arr.map((item) => {
  let counter = 0;
  function count() {
    counter++;
    item.innerHTML = `${counter} <span style="color:red">+</span>`;
    if (counter == item.dataset.number) {
      clearInterval(stop);
    }
  }

  let stop = setInterval(() => {
    count();
  }, 1000 / item.dataset.number);
});
