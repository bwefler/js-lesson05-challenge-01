// Lesson 5 challenge 1 "Click Event Kitty"

var button = document.querySelector(".show-cat");
var cat = document.querySelector(".cat");

// Add a Click Event
/*
Add an event listener and event handler for button to listen for a click event.
**
In the function body, use the cat variable and the classList property to add the “show” class.
Click the button again to see the surprise! 
If your surprise isn’t appearing, reload and try the button again.
*/

button.addEventListener("click", function () {
    // Clear surprise   
    if (cat.classList.contains("show")) {
        cat.classList.remove("show");
        button.innerText = "Surprise me";
    } else {
        // Show surprise
        cat.classList.add("show");
        button.innerText = "SURPRISE!!!";
    }
});
