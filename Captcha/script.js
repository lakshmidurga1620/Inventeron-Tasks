let submissionCount = 0;
let correctCaptcha = '';

const form = document.getElementById('myForm');
const captchaBox = document.getElementById('captchaBox');
const captchaDisplay = document.getElementById('captchaDisplay');
const captchaAnswer = document.getElementById('captchaAnswer');

function generateCaptcha() {
    const characters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let captcha = '';
    for (let i = 0; i < 6; i++) {
        captcha += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    correctCaptcha = captcha;
    captchaDisplay.textContent = captcha;
}

form.addEventListener('submit', function(e) {
    e.preventDefault();

    if (submissionCount === 0) {
        // First submit - show captcha only
        generateCaptcha();
        captchaBox.classList.remove('hidden');
        submissionCount++;
    } else {
        // Second submit - validate captcha
        const userAnswer = captchaAnswer.value.toUpperCase();
        
        if (userAnswer === correctCaptcha) {
            alert('Submitted successfully');
        } else {
            alert('Invalid captcha');
            generateCaptcha();
            captchaAnswer.value = '';
        }
    }
});