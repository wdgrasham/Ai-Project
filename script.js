// Get modal elements
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const closeBtn = document.getElementsByClassName('close')[0];
const serviceForm = document.getElementById('service-form');
const processingDiv = document.getElementById('processing');
const successDiv = document.getElementById('success');

// Get all service buttons
const serviceButtons = document.querySelectorAll('.service-btn');

// Add click event to each button
serviceButtons.forEach(button => {
    button.addEventListener('click', function() {
        const serviceName = this.textContent;
        modalTitle.textContent = serviceName;

        // Reset form and states
        serviceForm.reset();
        serviceForm.style.display = 'block';
        processingDiv.classList.add('hidden');
        successDiv.classList.add('hidden');

        // Show modal
        modal.style.display = 'block';
    });
});

// Close modal when clicking X
closeBtn.onclick = function() {
    modal.style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Handle form submission
serviceForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Hide form, show processing
    serviceForm.style.display = 'none';
    processingDiv.classList.remove('hidden');

    // After 3 seconds, show success message
    setTimeout(function() {
        processingDiv.classList.add('hidden');
        successDiv.classList.remove('hidden');

        // Close modal after 2 more seconds
        setTimeout(function() {
            modal.style.display = 'none';
        }, 2000);
    }, 3000);
});
