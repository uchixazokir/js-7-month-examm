let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

buttons.forEach(function(button) {
  button.addEventListener("click", function() {
    let value = button.textContent;

    if (button.id == "clean") {
      display.value = ""; 
    }
    else if (button.id == "back") {
      display.value = display.value.slice(0, -1); 
    }
    else if (button.id == "equal") {
      display.value = eval(display.value); 
    }
    else {
      display.value += value; 
    }
  });
});
