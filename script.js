// Function to play the pop sound and redirect after a delay
function playPopAndRedirect(page) {
    const popSound = document.getElementById('pop-sound');
    popSound.currentTime = 0;  // Reset the sound to start from the beginning
    popSound.play();           // Play the pop sound

    // Delay the redirection by 10ms (or adjust based on the length of the sound)
    setTimeout(function() {
        window.location.href = page;
    }, 10);  // Short delay
}

// Function to play the pop sound only (for non-redirecting buttons)
function playPopSound() {
    const popSound = document.getElementById('pop-sound');
    popSound.currentTime = 0;
    popSound.play();
}

// Optional: Start background music when the page loads
window.onload = function() {
    const bgMusic = document.getElementById('bg-music');
    bgMusic.volume = 0.5; // Adjust volume if needed
    bgMusic.play();

    addBubbles();  // Call the function to create and position bubbles
};

// Career options data
const careers = [
    { name: "Doctor", icon: "doctor.jpeg" },
    { name: "Engineer", icon: "engineer.jpeg" },
    { name: "Artist", icon: "artist.jpeg" },
    { name: "Teacher", icon: "teacher.jpeg" },
    { name: "Scientist", icon: "scientist.jpeg" }
];

// Get the thought bubbles container
const bubblesContainer = document.getElementById("bubbles");

// Function to handle bubble click event and redirect to a new page with levels
function handleBubbleClick(careerName) {
    // Redirect to a new page with levels
    window.location.href = `levels.html?career=${encodeURIComponent(careerName)}`;
}

// Function to create and display bubbles
// Function to create and display bubbles
function addBubbles() {
    // Clear existing bubbles if any
    bubblesContainer.innerHTML = '';

    // Create bubble elements for each career
    careers.forEach((career) => {
        const bubble = document.createElement("div");
        bubble.classList.add("bubble");
        bubble.innerHTML = `
            <img src="${career.icon}" alt="${career.name}" class="icon-img">
            <p>${career.name}</p>
        `;

        // Add click event listener to redirect to a new page
        bubble.addEventListener('click', function() {
            handleBubbleClick(career.name);
        });

        bubblesContainer.appendChild(bubble);
    });

    // Set main doll image and position bubbles around it
    const dollImage = document.querySelector(".doll");
    const dollRect = dollImage.getBoundingClientRect();
    const dollCenterX = dollRect.left + dollRect.width / 2;
    const dollCenterY = dollRect.top + dollRect.height / 2;

    // Function to calculate circular positions
    function calculateCircularPosition(angleInDegrees, radius) {
        const angleInRadians = (angleInDegrees * Math.PI) / 180;
        const x = dollCenterX + radius * Math.cos(angleInRadians);
        const y = dollCenterY + radius * Math.sin(angleInRadians);
        return { x, y };
    }

    // Adjust radius and offsets
    const radius = 200; // Adjust radius for bubble placement

    const bubbles = document.querySelectorAll('.bubble');

    // Position each bubble
    bubbles.forEach((bubble, index) => {
        const angle = (index * 360) / bubbles.length;
        const { x, y } = calculateCircularPosition(angle, radius);

        console.log(`Bubble ${index}: x = ${x}, y = ${y}`); // Debugging information

        bubble.style.position = 'absolute'; // Ensure position is absolute
        bubble.style.left = `${x}px`;
        bubble.style.top = `${y}px`;

        // Animate bubbles with a delay
        setTimeout(() => {
            bubble.classList.add("show");
        }, 100 * index); // Adjust delay to suit your animation needs
    });
}
