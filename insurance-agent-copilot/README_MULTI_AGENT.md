# 🤖 Multi-Agent AI System - Complete Guide

## 🎯 What Is This?

A revolutionary AI-powered insurance agent copilot with **5 specialized AI agents** that work together to help insurance agents manage their daily work. The system features:

- **Centered Mic UI** - Intuitive voice-first interface
- **Auto-Context Loading** - AI knows your day before you ask
- **Intelligent Delegation** - Right agent for every task
- **IRDAI Compliance** - Built-in safety
- **One-Click AI Refresh** - Update all recommendations instantly

## 🚀 Quick Start (30 seconds)

```bash
# 1. Start everything
python start_multi_agent.py

# 2. Open browser
http://localhost:3000

# 3. Login (any email/password)

# 4. Click "AI" in bottom navigation

# 5. Click the big mic and start talking!
```

## 🤖 Meet Your AI Team

### 1. 🎯 Root Agent - Your Main Assistant
**What it does:**
- Greets you with daily briefing
- Answers insurance questions (LIC, policies, terms)
- Delegates to specialists automatically
- Maintains conversation context

**Example:**
```
You: "What is LIC?"
Root: "LIC stands for Life Insurance Corporation of India..."

You: "Compare term life and endowment"
Root: [Delegates to Policy Agent] → Detailed comparison
```

### 2. 📋 Policy Agent - Product Expert
**What it does:**
- Reads policy documents (5 LIC products)
- Compares products side-by-side
- Suggests policies based on customer profile
- Assigns policies after asking qualifying questions

**Example:**
```
You: "Compare term life and endowment"
Policy Agent:
- Term Life: ₹500-5000/month, pure protection
- Endowment: ₹2000-10000/month, savings + protection
- Recommendation: Term Life for young professionals
```

### 3. 🎯 Leads Agent - Lead Manager
**What it does:**
- Complete control over leads
- Updates AI scores and conversion probability
- Analyzes interaction timeline
- Tracks sentiment trends
- Refreshes all AI recommendations

**Example:**
```
You: "Show me hot leads"
Leads Agent: Lists 3 hot leads with AI scores

You: "Tell me about Priya"
Leads Agent: "Priya Sharma: Hot lead, 78% conversion, 
AI Score 92/100, Last contact 2 days ago..."

You: "Make her warm"
Leads Agent: "✅ Lead temperature updated to WARM"
```

### 4. 👥 Customer Agent - Retention Expert
**What it does:**
- Complete control over customers
- Calculates retention scores
- Identifies churn risk
- Suggests retention strategies
- Manages renewals

**Example:**
```
You: "Show customers needing renewal"
Customer Agent: Lists customers with renewal dates

You: "Analyze retention for Amit"
Customer Agent: "Retention Score: 85%, Low churn risk
Strategy: Regular check-ins, upsell opportunities"
```

### 5. ✍️ Text Analysis Agent - Communication Expert
**What it does:**
- Drafts WhatsApp/SMS/Email messages
- Checks IRDAI compliance automatically
- Provides safe alternatives for risky phrases
- Analyzes sentiment
- Requires user approval before sending

**Example:**
```
You: "Draft WhatsApp for Priya about term life"
Text Agent: 
"Hi Priya! Following up on your interest in term life...
✅ Message is IRDAI compliant. Send?"

You: "Yes"
Text Agent: "✅ WhatsApp sent to Priya!"
```

## 🎨 UI Features

### Centered Mic Interface
When you open the AI page, you see:
- **Large centered mic** (132x132px)
- **AI icon** with gradient
- **Daily context loading** in background
- **Summary card** showing hot leads, renewals, tasks
- **Smooth animations**

After clicking the mic:
- Mic moves to normal position
- Chat interface appears
- Daily briefing presented
- You can speak or type

### Refresh AI Buttons
On Leads and Customers pages:
- **"Refresh AI" button** in top-right
- **Zap icon** (⚡) indicator
- **One-click** to update all AI scores
- **Success message** and auto-reload

## 📊 Daily Context

When you enter the AI page, it automatically loads:

**Leads Summary:**
- Total leads count
- Hot leads count
- Follow-ups needed
- Renewals due
- Pending tasks
- Urgent tasks

**Customers Summary:**
- Total customers
- Hot customers
- Follow-ups needed

**Priority Actions:**
- High priority tasks
- Urgent follow-ups
- Renewals to process

## 🎯 Common Use Cases

### 1. Morning Briefing
```
Open AI page → See daily context → Click mic
AI: "Good morning! 3 hot leads, 2 renewals due, 5 tasks..."
```

### 2. Policy Questions
```
You: "What's the difference between term life and endowment?"
AI: [Policy Agent explains differences]

You: "Which is better for a 30-year-old?"
AI: [Policy Agent recommends based on age]
```

### 3. Lead Management
```
You: "Show me hot leads"
AI: [Leads Agent lists hot leads]

You: "Update Priya's temperature to warm"
AI: [Leads Agent updates] "✅ Done!"
```

### 4. Message Drafting
```
You: "Draft WhatsApp for Priya about term life"
AI: [Text Agent drafts message]
AI: "✅ Compliant. Send?"

You: "Yes"
AI: "✅ Sent!"
```

### 5. Refresh AI Scores
```
Go to Leads page → Click "Refresh AI" button
AI: [Leads Agent recalculates all scores]
AI: "✅ AI scores refreshed for 5 leads!"
Page reloads with new scores
```

## 🔧 Technical Details

### Backend
- **Language:** Python 3.9+
- **Framework:** FastAPI
- **AI Model:** Google Gemini 2.0 Flash
- **Agents:** 5 specialized agents
- **Tools:** 20+ tool functions
- **Storage:** JSON-based context

### Frontend
- **Framework:** React 18 + TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Voice:** Whisper (offline)
- **Icons:** Lucide

### API Endpoints
```
GET  /api/daily-context          - Daily summary
POST /api/agent                  - Main agent endpoint
POST /api/agent/stream           - Streaming responses
POST /api/refresh-ai-scores      - Refresh AI scores
GET  /api/leads                  - Get leads
GET  /api/templates              - Get templates
POST /api/compliance/validate    - Check compliance
```

## 📝 Example Conversations

### General Insurance
```
You: "What is LIC?"
AI: "LIC stands for Life Insurance Corporation of India. 
It's India's largest life insurance company, established 
in 1956."

You: "What's sum assured?"
AI: "Sum Assured is the guaranteed amount payable on 
death or maturity of the policy."
```

### Policy Comparison
```
You: "Compare term life and endowment"
AI: [Detailed comparison table]
- Type, Premium, Coverage, Features, Best For

You: "Which should I recommend to a 30-year-old?"
AI: "For a 30-year-old, Term Life is recommended because:
- Affordable premiums
- High coverage
- Suitable for young professionals"
```

### Lead Operations
```
You: "Find Priya Sharma"
AI: "Found: Priya Sharma
- Temperature: Hot 🔥
- Conversion: 78%
- AI Score: 92/100
- Interest: Term Life, Health
- Next Action: Call today 6-8 PM"

You: "What's her timeline?"
AI: [Shows interaction history with sentiment analysis]
```

### Compliance Checking
```
You: "Check if this is compliant: Guaranteed 20% returns"
AI: "⚠️ Compliance Issues Found:
- 'Guaranteed returns' should be 'potential returns 
  based on market performance'

Safe Alternative: 'Potential 20% returns based on 
market performance'"
```

## 🎊 Success Indicators

### ✅ System Working When:
1. Centered mic appears on AI page
2. Context loads and displays summary
3. Mic click transitions to chat
4. Daily briefing appears automatically
5. Voice input transcribes correctly
6. Text input sends messages
7. Agents delegate intelligently
8. Refresh AI updates all scores
9. Messages pass compliance checks
10. Context persists across sessions

## 🔍 Troubleshooting

### Mic doesn't appear
- Check frontend is running: http://localhost:3000
- Clear browser cache
- Check console for errors

### Context doesn't load
- Check backend is running: http://localhost:5000
- Check `/api/daily-context` endpoint
- Verify data files exist

### Agents don't respond
- Check `GEMINI_API_KEY` in `.env`
- Check backend logs
- Test at http://localhost:5000/docs

### Refresh AI doesn't work
- Check `/api/refresh-ai-scores` endpoint
- Verify agent files exist
- Check browser console

### Voice doesn't work
- Check Whisper server running
- Check microphone permissions
- Test with text input first

## 📚 Documentation

- **QUICK_START_MULTI_AGENT.md** - Quick start guide
- **MULTI_AGENT_SYSTEM_PLAN.md** - Implementation plan
- **MULTI_AGENT_IMPLEMENTATION_COMPLETE.md** - Detailed report
- **VISUAL_FLOW_GUIDE.md** - Visual flows and diagrams
- **IMPLEMENTATION_SUMMARY.md** - Summary
- **README_MULTI_AGENT.md** - This file

## 🎉 Features Summary

✅ **5 Specialized Agents** - Root, Policy, Leads, Customer, Text Analysis
✅ **Centered Mic UI** - Intuitive voice-first interface
✅ **Auto-Context Loading** - Daily briefing on entry
✅ **Intelligent Delegation** - Right agent for every task
✅ **Shared Context** - All agents access same data
✅ **Refresh AI Scores** - One-click updates
✅ **IRDAI Compliance** - Automatic checking
✅ **Voice & Text Input** - Both supported
✅ **Streaming Responses** - Real-time feel
✅ **Context-Aware** - Agents know user state

## 🚀 Ready to Go!

Everything is implemented and ready. Just run:

```bash
python start_multi_agent.py
```

Then open http://localhost:3000 and experience the future of insurance agent productivity!

---

**Built with ❤️ for insurance agents everywhere! 🎊**
