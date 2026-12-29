// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Contact form: Web3Forms forwards each message to email
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', async e => {
    e.preventDefault();
    const button = form.querySelector('button');
    button.disabled = true;
    status.textContent = 'Sending...';
    try {
        const data = Object.fromEntries(new FormData(form));
        data.subject = `Website message from ${data.name}`;
        const res = await fetch(form.action, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(data),
            signal: AbortSignal.timeout(15000) // never leave the button hanging
        });
        const result = await res.json();
        if (!res.ok || !result.success) throw new Error(result.message);
        form.reset();
        status.textContent = 'Thank you for your message. I will get back to you as soon as possible.';
    } catch (err) {
        console.error(err);
        status.textContent = 'Sorry, the message could not be sent. Please email me directly using the link below.';
    } finally {
        button.disabled = false;
    }
});
