// Get references to the HTML elements
const counterDisplay = document.getElementById('counter-display');
const decrementBtn = document.getElementById('decrement-btn');
const resetBtn = document.getElementById('reset-btn');
const incrementBtn = document.getElementById('increment-btn');

// Initialize the counter value
let counter = 0;

// Function to update the display
function updateDisplay() {
    counterDisplay.textContent = counter;
}

// Event listener for decrement button
decrementBtn.addEventListener('click', function() {
    counter--;
    updateDisplay();
});

// Event listener for reset button
resetBtn.addEventListener('click', function() {
    counter = 0;
    updateDisplay();
});

// Event listener for increment button
incrementBtn.addEventListener('click', function() {
    counter++;
    updateDisplay();
});

// Initial display update
updateDisplay();
