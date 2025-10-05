// Get the alphabet container
const alphabetContainer = document.querySelector('.alphabet-container');

// Function to generate alphabet letters dynamically
function generateAlphabets() {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

    // Loop through each letter
    for (let i = 0; i < alphabet.length; i++) {
        const letterDiv = document.createElement('div');
        letterDiv.classList.add('letter');
        letterDiv.textContent = alphabet[i];

        // Append the letter to the container
        alphabetContainer.appendChild(letterDiv);
    }
}

// Call the function to generate and display alphabets
generateAlphabets();
