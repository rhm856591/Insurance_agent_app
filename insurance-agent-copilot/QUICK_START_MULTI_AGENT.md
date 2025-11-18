# 🚀 Quick Start - Multi-Agent AI System

## Start Everything with One Command

```bash
python start_multi_agent.py
```

That's it! This will:
- ✅ Start backend with 5 AI agents (port 5000)
- ✅ Start frontend (port 3000)
- ✅ Check and configure everything automatically

## Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Docs**: http://localhost:5000/docs

## First Time Using the AI

1. **Open** http://localhost:3000
2. **Login** with any email/password
3. **Click "AI"** in bottom navigation
4. **See** large centered mic with daily context loading
5. **Click mic** to start
6. **Chat interface** appears with daily briefing
7. **Speak or type** your questions!

## Example Interactions

### General Insurance Questions
```
You: "What is LIC?"
AI: "LIC stands for Life Insurance Corporation of India..."

You: "What's the difference between term life and endowment?"
AI: [Delegates to Policy Agent] "Term Life provides pure protection..."
```

### Policy Comparisons
```
You: "Compare term life and endowment"
AI: [Policy Agent] Shows detailed comparison table

You: "Which is better for a 30-year-old?"
AI: [Policy Agent] "For a 30-year-old, Term Life is recommended..."
```

### Lead Management
```
You: "Show me hot leads"
AI: [Leads Agent] Lists all hot leads with scores

You: "Tell me about Priya Sharma"
AI: [Leads Agent] "Here's Priya Sharma: Hot lead, 78% conversion..."

You: "Make her warm"
AI: [Leads Agent] "✅ Lead temperature updated to WARM"
```

### Message Drafting
```
You: "Draft WhatsApp for Priya about term life"
AI: [Text Analysis Agent] 
"Draft WhatsApp Message:
Hi Priya! Following up on your interest in term life coverage...
✅ Message is IRDAI compliant. Would you like to send this?"

You: "Yes, send it"
AI: "✅ WhatsApp sent to Priya Sharma!"
```

### Customer Management
```
You: "Show me customers needing renewal"
AI: [Customer Agent] Lists customers with renewal dates

You: "Analyze retention for Amit Patel"
AI: [Customer Agent] "Retention Score: 85%..."
```

## Refresh AI Scores

On **Leads** or **Customers** page:
1. Click **"Refresh AI"** button (top-right, with ⚡ icon)
2. Wait for processing
3. See **"✅ AI scores refreshed!"**
4. Page reloads with updated scores

## Stop the Application

Press **Ctrl+C** in the terminal where you ran `start_multi_agent.py`

All services will stop automatically.

## Troubleshooting

### Port Already in Use
The script automatically kills processes on ports 5000 and 3000.

### GEMINI_API_KEY Not Set
1. Copy `.env.example` to `.env`
2. Add your Gemini API key
3. Restart

### Backend Won't Start
Check Python version: `python --version` (need 3.9+)

### Frontend Won't Start
Run: `npm install` then try again

## Features Overview

### 🤖 5 AI Agents
1. **Root Agent** - Main orchestrator, LIC expert
2. **Policy Agent** - Policy docs, comparisons
3. **Leads Agent** - Lead management, AI scoring
4. **Customer Agent** - Customer retention, lifecycle
5. **Text Analysis Agent** - Message drafting, compliance

### 🎯 Key Features
- Auto-loads daily context on entry
- Intelligent agent delegation
- IRDAI compliance checking
- AI score refresh (one-click)
- Voice and text input
- Streaming responses
- Context-aware conversations

### 📊 Daily Context Includes
- Hot leads count
- Renewals due
- Pending tasks
- Urgent actions
- Customer summary

## Tips

1. **Be Specific**: "Compare term life and endowment" works better than "compare policies"
2. **Use Names**: "Tell me about Priya" works if Priya is in your leads
3. **Ask Follow-ups**: AI remembers context within conversation
4. **Check Compliance**: Always review drafted messages before sending
5. **Refresh AI**: Click refresh after adding new interactions

## What's Next?

- Explore all 5 agents
- Try voice input
- Draft compliant messages
- Compare policies
- Refresh AI scores
- Manage leads and customers

---

**Enjoy your AI-powered insurance assistant! 🎉**
