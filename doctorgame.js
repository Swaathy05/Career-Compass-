// Word pairs for Doctor game
const doctorWordPairs = [
    { word1: "Stethoscope", word2: "Tool for listening to heartbeats" },
    { word1: "Thermometer", word2: "Measures body temperature" },
    { word1: "Syringe", word2: "Used for injections" },
    { word1: "Scalpel", word2: "Used for surgeries" },
    { word1: "X-ray", word2: "Imaging technology" }
];

// Shuffle the array
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Initialize the game
function initDoctorGame() {
    const leftColumn = document.getElementById('left-column');
    const rightColumn = document.getElementById('right-column');

    // Shuffle words in both columns
    const shuffledWords1 = shuffle([...doctorWordPairs]);
    const shuffledWords2 = shuffle([...doctorWordPairs]);

    // Create drag elements in the left column
    shuffledWords1.forEach(pair => {
        const wordDiv = document.createElement('div');
        wordDiv.classList.add('word');
        wordDiv.textContent = pair.word1;
        wordDiv.setAttribute('draggable', true);
        wordDiv.addEventListener('dragstart', dragStart);
        leftColumn.appendChild(wordDiv);
    });

    // Create drop targets in the right column
    shuffledWords2.forEach(pair => {
        const targetDiv = document.createElement('div');
        targetDiv.classList.add('drop-target');
        targetDiv.textContent = pair.word2;
        targetDiv.setAttribute('data-word', pair.word1);
        targetDiv.addEventListener('dragover', dragOver);
        targetDiv.addEventListener('drop', drop);
        rightColumn.appendChild(targetDiv);
    });
}

// Drag and drop functions
let draggedItem = null;
let correctMatches = 0;

function dragStart(e) {
    draggedItem = e.target;
}

function dragOver(e) {
    e.preventDefault();
}

function drop(e) {
    e.preventDefault();
    const targetWord = e.target.getAttribute('data-word');
    
    // Check if the dragged word matches the drop target
    if (draggedItem.textContent === targetWord) {
        e.target.textContent = draggedItem.textContent;
        draggedItem.style.visibility = 'hidden';
        correctMatches++;
    } else {
        alert("Incorrect match! Try again.");
    }
}

// Check answers and display stars based on the score
document.querySelector('.check-btn').addEventListener('click', () => {
    const remainingWords = document.querySelectorAll('.word:not([style*="visibility: hidden"])');
    if (remainingWords.length === 0) {
        displayStars(correctMatches);
    } else {
        alert("Some words are still unmatched. Keep going!");
    }
});

// Function to display stars based on the number of correct matches
function displayStars(matches) {
    const starContainer = document.querySelector('.star-container');
    const starRating = document.getElementById('star-rating');

    starRating.innerHTML = ''; // Clear previous stars

    let stars = '';
    if (matches === 5) {
        stars = '⭐⭐⭐⭐⭐';
    } else if (matches === 4) {
        stars = '⭐⭐⭐⭐';
    } else if (matches === 3) {
        stars = '⭐⭐⭐';
    } else if (matches === 2) {
        stars = '⭐⭐';
    } else if (matches === 1) {
        stars = '⭐';
    }

    starRating.innerHTML = stars;
    starContainer.style.display = 'block'; // Show the star container
}

// Start the game
initDoctorGame();
