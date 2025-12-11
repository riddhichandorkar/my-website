// Scroll to Contact Section
document.getElementById('contactBtn').addEventListener('click', function() {
    const contactSection = document.getElementById('contact');
    contactSection.scrollIntoView({ behavior: 'smooth' });
});

// Toggle Work Experience Details
document.querySelectorAll('.job h2').forEach(jobTitle => {
    jobTitle.style.cursor = 'pointer'; // optional: show pointer
    jobTitle.addEventListener('click', () => {
        const ul = jobTitle.nextElementSibling.nextElementSibling; // select ul after spans
        if (ul.style.display === 'none' || ul.style.display === '') {
            ul.style.display = 'block';
        } else {
            ul.style.display = 'none';
        }
    });
});
