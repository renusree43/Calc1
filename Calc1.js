const resultEl = document.getElementById("result");
const historyList = document.getElementById("historyList");

function loadHistory() {
  const history = JSON.parse(localStorage.getItem("Calc1History")) || [];
  historyList.innerHTML = history.map(item => <li>${item}</li>).join('');
}
window.onload = loadHistory;

function calc(op) {
  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);
  if (isNaN(n1)||isNaN(n2)) return alert("Enter both numbers!");
  let res = op === '+' ? n1+n2 : op==='-'? n1-n2 : op==='*'? n1*n2 : n2!==0?n1/n2:"Error";
  resultEl.textContent = "Result: " + res;
  const history = JSON.parse(localStorage.getItem("Calc1History")) || [];
  history.push(`${n1} ${op} ${n2} = ${res}`);
  localStorage.setItem("Calc1History", JSON.stringify(history));
  loadHistory();
}

function clearHistory() {
  localStorage.removeItem("Calc1History");
  loadHistory();
}