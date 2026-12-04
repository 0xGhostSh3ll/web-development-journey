
const title = document.getElementById("title");
title.textContent = "Сайн байна уу!";


title.style.color = "blue";
title.style.fontSize = "50px";


const msg = document.getElementById("msg");
const go = document.getElementById("go");

go.addEventListener("click", () => {
  msg.textContent = "Дарагдлаа!";   
  msg.style.color = "green";        
});


const countEl = document.getElementById("count");
const plus = document.getElementById("plus");
const minus = document.getElementById("minus");
const reset = document.getElementById("reset");

let count = 0;

// Дэлгэцийг шинэчилдэг функц: тоо ба өнгийг хамт солино
function render() {
  countEl.textContent = count;

  if (count > 10) {
    countEl.style.color = "red";     // 8. 10-аас дээш бол улаан
  } else {
    countEl.style.color = "black";   // эс бөгөөс хар
  }
}

// 5. +1
plus.addEventListener("click", () => {
  count++;
  render();
});

// 6. -1 (0-ээс доош орохгүй)
minus.addEventListener("click", () => {
  if (count > 0) {
    count--;
    render();
  }
});

// 7. Дахин эхлэх
reset.addEventListener("click", () => {
  count = 0;
  render();
});