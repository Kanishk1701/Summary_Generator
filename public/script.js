document.addEventListener('DOMContentLoaded', function() {
    // DOM elements
    const fileInput = document.getElementById('fileInput');
    const uploadBtn = document.getElementById('uploadBtn');
    const fileName = document.getElementById('fileName');
    const transcriptText = document.getElementById('transcriptText');
    const customPrompt = document.getElementById('customPrompt');
    const generateBtn = document.getElementById('generateBtn');
    const loading = document.getElementById('loading');
    const summarySection = document.getElementById('summarySection');
    const summaryOutput = document.getElementById('summaryOutput');
    const emailSubject = document.getElementById('emailSubject');
    const emailRecipients = document.getElementById('emailRecipients');
    const sendEmailBtn = document.getElementById('sendEmailBtn');

    // File upload handling
    uploadBtn.addEventListener('click', () => {
        fileInput.click();
    });

    fileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            fileName.textContent = file.name;
            
            // Read file content
            const reader = new FileReader();
            reader.onload = function(e) {
                transcriptText.value = e.target.result;
                checkGenerateButton();
            };
            reader.readAsText(file);
        }
    });

    // Monitor transcript input
    transcriptText.addEventListener('input', checkGenerateButton);

    function checkGenerateButton() {
        const hasContent = transcriptText.value.trim().length > 0;
        generateBtn.disabled = !hasContent;
    }

    // Generate summary
    generateBtn.addEventListener('click', async function() {
        const transcript = transcriptText.value.trim();
        const prompt = customPrompt.value.trim();

        if (!transcript) {
            alert('Please provide a meeting transcript');
            return;
        }

        // Show loading
        generateBtn.disabled = true;
        loading.style.display = 'flex';
        summarySection.style.display = 'none';

        try {
            const response = await fetch('/api/summarize', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    transcript: transcript,
                    customPrompt: prompt
                })
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const errorMessage = errorData.error || `HTTP error! status: ${response.status}`;
                throw new Error(errorMessage);
            }

            const data = await response.json();
            
            if (!data.summary) {
                throw new Error('No summary was generated. Please try again.');
            }
            
            // Display summary
            summaryOutput.value = data.summary;
            summarySection.style.display = 'block';
            
            // Scroll to summary
            summarySection.scrollIntoView({ behavior: 'smooth' });

        } catch (error) {
            console.error('Error:', error);
            let errorMessage = 'Failed to generate summary. ';
            
            if (error.message.includes('API key') || error.message.includes('authentication')) {
                errorMessage += 'Please check your Gemini API key in the server configuration.';
            } else if (error.message.includes('quota') || error.message.includes('limit')) {
                errorMessage += 'API quota exceeded or rate limit reached. Please try again later.';
            } else {
                errorMessage += error.message || 'Please try again later.';
            }
            
            alert(errorMessage);
        } finally {
            // Hide loading
            loading.style.display = 'none';
            generateBtn.disabled = false;
        }
    });

    // Send email
    sendEmailBtn.addEventListener('click', async function() {
        const summary = summaryOutput.value.trim();
        const subject = emailSubject.value.trim() || 'Meeting Summary';
        const recipients = emailRecipients.value.trim();

        if (!summary) {
            alert('No summary to send');
            return;
        }

        if (!recipients) {
            alert('Please enter recipient email addresses');
            return;
        }

        // Validate email format
        const emailList = recipients.split(',').map(email => email.trim());
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const invalidEmails = emailList.filter(email => !emailRegex.test(email));
        
        if (invalidEmails.length > 0) {
            alert(`Invalid email addresses: ${invalidEmails.join(', ')}`);
            return;
        }

        sendEmailBtn.disabled = true;
        sendEmailBtn.textContent = 'Sending...';

        try {
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    recipients: emailList,
                    subject: subject,
                    summary: summary
                })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            alert('Email sent successfully!');
            
            // Clear email fields
            emailSubject.value = '';
            emailRecipients.value = '';

        } catch (error) {
            console.error('Error:', error);
            alert('Failed to send email. Please check your email configuration and try again.');
        } finally {
            sendEmailBtn.disabled = false;
            sendEmailBtn.textContent = 'Send Email';
        }
    });

    // Initialize
    checkGenerateButton();
});
