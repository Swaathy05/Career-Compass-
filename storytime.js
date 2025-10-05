// Hover animation on stories
document.querySelectorAll('.story').forEach(story => {
    story.addEventListener('mouseover', function () {
        this.style.transform = 'scale(1.15)';
    });

    story.addEventListener('mouseleave', function () {
        this.style.transform = 'scale(1)';
    });
});

// Add click interaction for extra fun
document.querySelectorAll('.story').forEach(story => {
    story.addEventListener('click', function () {
        this.classList.add('clicked');
        setTimeout(() => {
            this.classList.remove('clicked');
        }, 1000);
    });
});
