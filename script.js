// Global variable for scope demonstration
let globalCounter = 0;

// Part 2: JavaScript Functions — Scope, Parameters & Return Values

// Function to calculate area: takes parameters width and height, returns the area
function calculateArea(width, height) {
    // Local variables in function scope
    let area = width * height;
    globalCounter++; // Modifying global variable
    console.log(`Global counter: ${globalCounter}`); // Demonstrating global scope access
    return area;
}

// Function to toggle visibility: takes elementId parameter, returns nothing but modifies DOM
function toggleVisibility(elementId) {
    let element = document.getElementById(elementId);
    if (element.style.display === 'none') {
        element.style.display = 'block';
    } else {
        element.style.display = 'none';
    }
    // Local scope: this variable is only accessible within this function
    let localMessage = 'Visibility toggled';
    console.log(localMessage);
}

// Function to animate element: takes elementId, adds animation class
function animateElement(elementId) {
    let element = document.getElementById(elementId);
    element.classList.add('animate');
    // Remove class after animation
    setTimeout(() => {
        element.classList.remove('animate');
    }, 500);
}

// Part 3: Combining CSS Animations with JavaScript

// Function to trigger box animation
function triggerBoxAnimation() {
    let box = document.querySelector('.animated-box');
    box.classList.add('animate');
    // Remove class after animation
    setTimeout(() => {
        box.classList.remove('animate');
    }, 500);
}

// Function to flip card
function flipCard() {
    let card = document.querySelector('.card');
    card.classList.toggle('flipped');
}

// Function to show popup
function showPopup() {
    let popup = document.getElementById('popup');
    popup.classList.add('show');
}

// Function to close popup
function closePopup() {
    let popup = document.getElementById('popup');
    popup.classList.remove('show');
}

// Event listener for area calculation button
document.addEventListener('DOMContentLoaded', function() {
    // This function runs when DOM is loaded, demonstrating scope
    console.log('DOM loaded, global counter:', globalCounter);
});
