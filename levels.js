// Get the career name from the URL query parameter
const urlParams = new URLSearchParams(window.location.search);
const careerName = urlParams.get('career');

// Set the career title
document.getElementById('career-title').textContent = `${careerName} Levels`;

// Get the levels container
const levelsContainer = document.getElementById('levels-container');

// Generate level buttons (1-10)
for (let i = 1; i <= 10; i++) {
    const levelButton = document.createElement('button');
    levelButton.classList.add('level-btn');
    levelButton.textContent = i;

    levelButton.addEventListener('mouseover', () => {
        levelButton.style.backgroundColor = '#e55b50';
    });
    levelButton.addEventListener('mouseout', () => {
        levelButton.style.backgroundColor = '';
    });

    // Add a click event listener to each level button (optional)
    levelButton.addEventListener('click', () => {
        alert(`Level ${i} selected for ${careerName}`);
        // You can add redirection or additional functionality here if needed
    });

    levelsContainer.appendChild(levelButton);
}
