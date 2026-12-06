# AI Lead Capture and Auto-Reply System

An automation that captures customer leads, saves them to Google Sheets, generates a personalized AI reply with Gemini, and emails it to the customer.

## How it works

Python script -> n8n Webhook -> Google Sheets (save lead) -> Gemini (write reply) -> Google Sheets (save reply) -> Gmail (send reply)

## Tools used

- Python (requests)
- n8n Cloud
- Google Sheets
- Google Gemini API
- Gmail

## Features

- Unique Lead ID for every lead
- AI-written reply for each customer message
- Retry on fail for the AI step (3 tries)
- Error Alert workflow that emails me if a run fails

## Setup

1. Create an n8n Cloud account and build the workflow with the nodes above.
2. Create a Google Sheet with these columns: Lead_ID, Customer_Name, Email, Phone, Message, AI_Reply, Lead_Status, Created_At.
3. Add your own Google Sheets, Gmail and Gemini credentials inside n8n.
4. Publish the workflow and copy the Production webhook URL.
5. Put that URL in `send_lead.py` and run: `python send_lead.py`

## Note

No API keys or credentials are stored in this repository. They are saved securely inside n8n.

## Screenshots

### n8n workflow
![Workflow](1-workflow.png)

### Successful executions
![Executions](2-Executions.png)

### Google Sheet (email column hidden)
![Google Sheet](3-Sheets.png)
