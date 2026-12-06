const leadForm = document.getElementById("leadForm");
const submitBtn = document.getElementById("submitBtn");
const statusMessage = document.getElementById("statusMessage");

const webhookURL = "https://aianu.app.n8n.cloud/webhook/lead-capture";

leadForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const leadData = {
        customer_name: document.getElementById("customer_name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        product: document.getElementById("product").value,
        message: document.getElementById("message").value.trim()
    };

    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting...";
    statusMessage.textContent = "Sending your enquiry...";

    try {
        const response = await fetch(webhookURL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(leadData)
        });

        if (!response.ok) {
            throw new Error("Request failed: " + response.status);
        }

        statusMessage.textContent =
            "Thank you! Your enquiry has been submitted successfully.";
        statusMessage.style.color = "green";

        leadForm.reset();

    } catch (error) {
        statusMessage.textContent =
            "Unable to submit your enquiry. Please try again.";
        statusMessage.style.color = "red";
        console.error("Submission error:", error);

    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit Enquiry";
    }
});