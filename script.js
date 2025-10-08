// This code runs when the page is loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Find the button with the id "nextButton"
    const nextButton = document.getElementById('nextButton');

    // Check if the button exists on the current page
    if (nextButton) {
        // Add an event listener: when the button is clicked, run this function
        nextButton.addEventListener('click', function() {
            // Redirect the user to the celebration.html page
            window.location.href = 'celebration.html';
        });
    }
});