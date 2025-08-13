// Lesson 5 Challenge 2 "Event Handling with If & Else Statements"

var button = document.querySelector(".show-cat");
var cat = document.querySelector(".cat");

button.addEventListener("click", function () {
// Add conditional statements
// Change the button Text
    if (cat.classList.contains("show")) {
        // Remove & add classes again
        cat.classList.remove ("show");
        cat.classList.add("disappear");
        button.innerText = "Wait, come back!";
        }
    else {
        cat.classList.remove("disappear");
        cat.classList.add("show");
        button.innerText = "Scat, cat!";
    }
    console.log("button.innerText");
});

