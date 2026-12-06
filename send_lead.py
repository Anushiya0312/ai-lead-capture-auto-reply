
import requests

# Paste your n8n Production URL here
WEBHOOK_URL = "https://YOUR-INSTANCE.app.n8n.cloud/webhook/lead-capture"

# Sample customer information
lead_data = {
    "customer_name": "Anushiya",
    "email": "customer@example.com",
    "phone": "9876543210",
    "message": "I am interested in your AI automation services."
}

# Send customer data to n8n
response = requests.post(
    WEBHOOK_URL,
    json=lead_data
)

print("Status Code:", response.status_code)
print("Response:", response.text)
