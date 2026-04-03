let display = document.getElementById("display");
let historyBox = document.getElementById("history");
let sound = document.getElementById("sound");

function playSound() {
    sound.currentTime = 0;
    sound.play().catch(() => {});
}
function append(value) {
    playSound();
    if (display.innerText === "0"){
        display.innerText = value;
    } else {
        display.innerText += value;
    }
}

function clearDisplay() {
    display.innerText = "0";
}

function calculate() {
    try {
        let exp = display.innerText;
        let result = eval(exp);

        display.innerText = result;
        historyBox.innerHTML += exp + " = " + result + "<br>";
        localStorage.setItem("history", historyBox.innerHTML);
} catch {
    display.innerText = "Frror";
 }
}

function deleteLast() {
    playSound();
    
    if (display.innerText.length === 1) {
        display.innerText = "0";
        return;
    } else {
    display.innerText = display.innerText.slice(0, -1);
  }
}

document.addEventListener("keydown", function(e){
    if(!isNaN(e.key) || "+-*/.".includes(e.key)){
        append(e.key);
    }
    if(e.key === "Enter") calculate();
    if(e.key === "Backspace") deleteLast();
    if (e.key === "Escape") clearDisplay();
});

window.onload = function(){
    historyBox.innerHTML = localStorage.getItem("history") || "";
};

function toggleMode(){
    document.body.classList.toggle("light");
}

function clearHistory(){
    historyBox.innerHTML = "";
    localStorage.removeItem("history");
}