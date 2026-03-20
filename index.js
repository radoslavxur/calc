const display = document.getElementById("display");



function clearDisplay() {
    display.innerHTML = "";
}

function calculate() {
    display.innerHTML = eval(display.innerHTML);
}



const btn = document.querySelector("#btn");

btn.addEventListener("click", function() {
    let r = Math.floor(Math.random(0) * 256);
    let g = Math.floor(Math.random(0) * 256);
    let b = Math.floor(Math.random(0) * 256);
   let rez = `rgb(${r}, ${g}, ${b})`;
   document.body.style.backgroundColor = rez;
});


function press(value) {
    if (display.innerHTML === "" || display.innerHTML === "0") {
        display.innerHTML = value;
    }
    else {
        display.innerHTML += value;
    }
}