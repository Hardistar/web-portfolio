// ==========================================
// CONTACT FORM WITH BACKEND CONNECTION
// ==========================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Get form data
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Validate
        if (!name || !email || !message) {
            alert('Please fill in all required fields (Name, Email, Message)');
            return false;
        }
        
        if (!isValidEmail(email)) {
            alert('Please enter a valid email address');
            return false;
        }
        
        // Show loading
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        console.log('📤 Sending to backend...');
        console.log('Data:', { name, email, subject, message });
        
        try {
            // Send to backend - using 127.0.0.1 instead of localhost
            const response = await fetch('http://127.0.0.1:5000/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ 
                    name: name, 
                    email: email, 
                    subject: subject, 
                    message: message 
                })
            });
            
            console.log('📥 Response status:', response.status);
            
            const data = await response.json();
            console.log('📥 Response data:', data);
            
            if (data.success) {
                alert('✅ ' + data.message);
                contactForm.reset();
            } else {
                alert('❌ ' + (data.error || 'Something went wrong'));
            }
        } catch (error) {
            console.error('❌ Error:', error);
            alert('❌ Cannot connect to backend!\n\n1. Is the terminal running?\n2. Did you run: python app.py\n\nError: ' + error.message);
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
        
        return false;
    });
}

// Email validation
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}