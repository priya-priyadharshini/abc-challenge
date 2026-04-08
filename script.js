// Array of colors
let colors = ["green", "blue", "red"];

// Select all h3 tags
let headings = document.querySelectorAll("h3");

// Function to change color
function changeColor(event) {

    // Random color
    let randomColor =
        colors[Math.floor(Math.random() * colors.length)];

    event.target.style.color = randomColor;
}

// Add click event to all h3
headings.forEach(function(h3) {
    h3.addEventListener("click", changeColor);
});