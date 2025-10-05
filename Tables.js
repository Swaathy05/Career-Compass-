function showTable(number) {
    // Check if popup is being used
    if (document.getElementById('popup')) {
        // Display popup
        document.getElementById('popup').style.display = 'flex';

        // Set heading
        const heading = document.getElementById('table-heading');
        heading.textContent = `Multiplication Table of ${number}`;

        // Create table body
        const tableBody = document.getElementById('table-body');
        tableBody.innerHTML = ''; // Clear previous table

        // Generate the multiplication table
        for (let i = 1; i <= 10; i++) {
            const result = number * i;
            const p = document.createElement('p');
            p.textContent = `${number} x ${i} = ${result}`;
            tableBody.appendChild(p);
        }
    } else {
        // Get the display div
        const displayDiv = document.getElementById('table-display');

        // Clear any existing content
        displayDiv.innerHTML = '';

        // Create heading for the selected number
        const heading = document.createElement('h2');
        heading.textContent = `Multiplication Table of ${number}`;
        displayDiv.appendChild(heading);

        // Generate the multiplication table for the clicked number
        for (let i = 1; i <= 10; i++) {
            const result = number * i;
            const paragraph = document.createElement('p');
            paragraph.textContent = `${number} x ${i} = ${result}`;
            displayDiv.appendChild(paragraph);
        }

        // Optional: Add a colorful effect for fun
        displayDiv.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 80%)`;
    }
}

function closePopup() {
    document.getElementById('popup').style.display = 'none';
}
