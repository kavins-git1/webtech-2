/**
 * Scenario 2: Student Admission Portal Script
 * Handles HTML5 form submission, prevents default page reloading,
 * generates a random Application Reference ID, and displays a success feedback banner.
 */

document.addEventListener('DOMContentLoaded', () => {
    const admissionForm = document.getElementById('admissionForm');
    const submissionBanner = document.getElementById('submissionMessage');
    const appIdVal = document.getElementById('appIdVal');

    if (admissionForm) {
        admissionForm.addEventListener('submit', (event) => {
            // Prevent default form POST submission to keep page state intact
            event.preventDefault();

            // Validate native HTML5 form constraints
            if (admissionForm.checkValidity()) {
                // Generate a realistic Application ID
                const randomNum = Math.floor(1000 + Math.random() * 9000);
                const generatedAppId = `#AIT-2026-${randomNum}`;

                // Update text content in banner
                appIdVal.textContent = generatedAppId;

                // Display success banner
                submissionBanner.classList.remove('hidden');

                // Smooth scroll down to notification banner
                submissionBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else {
                // Trigger standard HTML5 validation message bubbles
                admissionForm.reportValidity();
            }
        });
    }
});
