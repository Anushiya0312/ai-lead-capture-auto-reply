# AI Lead Capture and Auto-Reply Automation System

## Project Overview

The **AI Lead Capture and Auto-Reply Automation System** is an AI-powered workflow automation project designed to simplify customer enquiry management.

When a customer submits an enquiry through the website, the system automatically sends the information to an n8n webhook. The workflow stores customer details in Google Sheets, uses Google's Gemini AI to generate a personalized email response, updates the CRM record, and sends the reply through Gmail.

This project reduces manual data entry, improves response time, and demonstrates how AI and workflow automation can be integrated into a business process.

## Key Features

- Customer enquiry submission through a responsive website.
- Automated lead capture using n8n Webhooks.
- Customer information storage in Google Sheets as a mini CRM.
- AI-generated personalized responses using Gemini API.
- Automatic email responses using Gmail.
- Python script for sending test lead information.
- Automated workflow execution and monitoring through n8n.

## Project Architecture

**Workflow:**

Customer Website / Python Test Script  
↓  
n8n Webhook  
↓  
Google Sheets – Store Lead Details  
↓  
Google Gemini AI – Generate Personalized Reply  
↓  
Google Sheets – Update AI Reply  
↓  
Gmail – Send Customer Email

## Technologies Used

| Technology | Purpose |
|---|---|
| n8n | Workflow automation |
| Python | Test lead submission |
| HTML | Website structure |
| CSS | Website styling |
| JavaScript | Form validation and API requests |
| Google Sheets | Lead management CRM |
| Gemini API | AI-generated email responses |
| Gmail | Automated email delivery |
| REST API | Communication between applications |
| JSON | Data exchange |
| Webhooks | Receive customer enquiries |
| Git & GitHub | Version control |

## Project Structure

```text
AI_Lead_Automation/
│
├── website/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── send_lead.py
│
└── README.md
```

## How It Works

1. A customer visits the website and fills out the enquiry form.
2. JavaScript collects the submitted information and sends a POST request to the n8n production webhook.
3. The n8n workflow receives the customer data in JSON format.
4. Google Sheets stores the customer information.
5. Gemini AI generates a personalized response based on the enquiry.
6. The generated response is updated in the CRM.
7. Gmail automatically sends the response to the customer.

## Setup Instructions

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project

```bash
cd AI_Lead_Automation
```

### 3. Run the Website

Open `website/index.html` in a browser.

### 4. Configure n8n

- Create an n8n workflow.
- Add a Webhook node with POST method.
- Connect Google Sheets to store customer information.
- Configure the Gemini AI node to generate responses.
- Add a Google Sheets update node.
- Configure Gmail to send automated replies.
- Publish the workflow and configure the webhook URL in the website JavaScript.

### 5. Run the Python Test Script

Install the required Python package:

```bash
pip install requests
```

Configure the n8n webhook URL in `send_lead.py`, then run:

```bash
python send_lead.py
```


## Future Improvements

- Add workflow error notifications.
- Add CAPTCHA and server-side validation to prevent spam.
- Store product selection and additional lead details in the CRM.
- Add lead classification and priority scoring using AI.
- Build a dashboard to monitor leads and workflow performance.

## Learning Outcomes

Through this project, I gained practical experience in:

- Building workflow automation using n8n.
- Working with webhooks, REST APIs, and JSON.
- Integrating an LLM API into a business workflow.
- Connecting multiple applications through automation.
- Handling customer enquiry data.
- Testing and monitoring automated workflows.

## Author

**Anushiya N.**

B.Tech – Artificial Intelligence and Data Science  
2022–2026



## Note

No API keys or credentials are stored in this repository. They are saved securely inside n8n.

## Screenshots

1. Customer enquiry website.
2. n8n automation workflow.
3. Successful n8n execution.
4. Google Sheets CRM records.
5. AI-generated email received in Gmail.

### n8n workflow
![Workflow](1-workflow.png)

### Successful executions
![Executions](2-Executions.png)

### Google Sheet (email column hidden)
![Google Sheet](3-Sheets.png)

### EnquiryForm
![Enquiry Form](Enquiryform.png)

