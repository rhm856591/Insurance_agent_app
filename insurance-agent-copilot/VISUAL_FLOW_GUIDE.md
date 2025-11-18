# 🎨 Visual Flow Guide - Multi-Agent AI System

## 🚀 User Journey

### 1. Opening the AI Page

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│                    ✨ (AI Icon)                        │
│                                                         │
│              AI Assistant                               │
│                                                         │
│        Loading your daily context...                    │
│                                                         │
│    ┌─────────────────────────────────────────┐        │
│    │  Hot Leads:        3                    │        │
│    │  Renewals Due:     2                    │        │
│    │  Pending Tasks:    5                    │        │
│    └─────────────────────────────────────────┘        │
│                                                         │
│                                                         │
│                  🎤 (Large Mic)                        │
│                  132x132px                              │
│                                                         │
│        Click to start speaking or typing               │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### 2. After Clicking Mic

```
┌─────────────────────────────────────────────────────────┐
│  🌅 Good morning! Here's your daily briefing:          │
│                                                         │
│  **Today's Overview:**                                  │
│                                                         │
│  **Leads:**                                            │
│  • Total: 5                                            │
│  • Hot leads: 3 🔥                                     │
│  • Follow-ups needed: 2                                │
│  • Renewals due: 2                                     │
│  • Pending tasks: 5                                    │
│                                                         │
│  **Customers:**                                        │
│  • Total: 5                                            │
│  • Hot customers: 2 🔥                                 │
│                                                         │
│  **Priority Actions:**                                 │
│  • [HIGH] Follow up with 3 hot leads                  │
│  • [HIGH] Process 2 renewals                          │
│                                                         │
│  💬 Ready to help! What would you like to focus on?   │
│                                                         │
│  ┌─────────────────────────────────────────┐          │
│  │ Type or speak...              🎤  📤   │          │
│  └─────────────────────────────────────────┘          │
└─────────────────────────────────────────────────────────┘
```

## 🤖 Agent Delegation Examples

### Example 1: Policy Question

```
User: "Compare term life and endowment"
  ↓
┌─────────────────────────────────────┐
│  Root Agent                         │
│  "Detects: Policy-related query"   │
└─────────────────────────────────────┘
  ↓ Delegates to
┌─────────────────────────────────────┐
│  Policy Agent                       │
│  "Reading policy documents..."      │
└─────────────────────────────────────┘
  ↓
Response:
**Comparison: Term Life vs Endowment**

**Type:**
  Term Life: Pure protection plan
  Endowment: Savings + protection

**Premium Range:**
  Term Life: ₹500 - ₹5000/month
  Endowment: ₹2000 - ₹10000/month

**Best For:**
  Term Life: Young professionals, high coverage
  Endowment: Long-term savers, goal planning

**Recommendation:**
Term Life: Best for pure protection at lowest cost
Endowment: Best for savings with protection
```

### Example 2: Lead Management

```
User: "Show me hot leads"
  ↓
┌─────────────────────────────────────┐
│  Root Agent                         │
│  "Detects: Lead management query"  │
└─────────────────────────────────────┘
  ↓ Delegates to
┌─────────────────────────────────────┐
│  Leads Agent                        │
│  "Searching hot leads..."           │
└─────────────────────────────────────┘
  ↓
Response:
Found 3 hot lead(s):

• Priya Sharma - hot - 78%
  Mumbai, Maharashtra
  Interest: Term Life, Health
  AI Score: 92/100
  Next Action: Call today 6-8 PM

• Rahul Mehta - hot - 85%
  Delhi, NCR
  Interest: Endowment, Whole Life
  AI Score: 88/100
  Next Action: Send proposal by tomorrow

• Amit Patel - hot - 72%
  Pune, Maharashtra
  Interest: Money Back
  AI Score: 85/100
  Next Action: Follow up on documents
```

### Example 3: Message Drafting

```
User: "Draft WhatsApp for Priya about term life"
  ↓
┌─────────────────────────────────────┐
│  Root Agent                         │
│  "Detects: Communication request"  │
└─────────────────────────────────────┘
  ↓ Delegates to
┌─────────────────────────────────────┐
│  Text Analysis Agent                │
│  "Drafting message..."              │
│  "Checking IRDAI compliance..."     │
└─────────────────────────────────────┘
  ↓
Response:
**Draft WhatsApp Message:**

"Hi Priya! Following up on your interest in term life 
coverage. Based on your profile, I recommend ₹1 crore 
coverage at ₹500/month. This provides comprehensive 
protection with tax benefits as per prevailing tax laws. 
Would you like to discuss? - Your Insurance Agent"

✅ Message is IRDAI compliant. Would you like to send this?

User: "Yes, send it"
  ↓
✅ WhatsApp sent to Priya Sharma!
```

## 🔄 Refresh AI Scores Flow

### On Leads Page

```
┌─────────────────────────────────────────────────────────┐
│  ← Back    Leads                    [⚡ Refresh AI]    │
├─────────────────────────────────────────────────────────┤
│  [All] [Hot] [Warm] [Cold] [Positive] [High Score]     │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌───────────────────────────────────────────────┐    │
│  │ 🔥 Priya Sharma              AI: 92           │    │
│  │ Mumbai, Maharashtra                           │    │
│  │ 😊 Positive  •  ₹25,000  •  Hot             │    │
│  └───────────────────────────────────────────────┘    │
│                                                         │
│  ┌───────────────────────────────────────────────┐    │
│  │ 🔥 Rahul Mehta               AI: 88           │    │
│  │ Delhi, NCR                                    │    │
│  │ 😊 Positive  •  ₹45,000  •  Hot             │    │
│  └───────────────────────────────────────────────┘    │
│                                                         │
└─────────────────────────────────────────────────────────┘

User clicks "Refresh AI" button
  ↓
┌─────────────────────────────────────┐
│  Leads Agent                        │
│  "Analyzing all leads..."           │
│  "Recalculating AI scores..."       │
│  "Updating recommendations..."      │
└─────────────────────────────────────┘
  ↓
✅ AI scores refreshed for 5 leads!
All lead recommendations have been updated based on 
latest interactions and data.
  ↓
Page reloads with new scores
```

## 📊 Context Flow Diagram

```
┌─────────────────────────────────────────────────────────┐
│                  Shared Context (JSON)                  │
│                                                         │
│  {                                                      │
│    "user_session": {...},                              │
│    "leads_context": {...},                             │
│    "customers_context": {...},                         │
│    "tasks_context": {...},                             │
│    "messages_context": {...},                          │
│    "policy_context": {...}                             │
│  }                                                      │
└─────────────────────────────────────────────────────────┘
         ↑                    ↑                    ↑
         │                    │                    │
    ┌────┴────┐         ┌────┴────┐         ┌────┴────┐
    │  Root   │         │ Policy  │         │  Leads  │
    │  Agent  │         │  Agent  │         │  Agent  │
    └─────────┘         └─────────┘         └─────────┘
         ↑                                        ↑
         │                                        │
    ┌────┴────┐                            ┌────┴────┐
    │Customer │                            │  Text   │
    │  Agent  │                            │Analysis │
    └─────────┘                            └─────────┘
```

## 🎯 Agent Specialization Matrix

```
┌──────────────┬──────┬────────┬───────┬──────────┬──────────┐
│   Feature    │ Root │ Policy │ Leads │ Customer │   Text   │
├──────────────┼──────┼────────┼───────┼──────────┼──────────┤
│ Orchestrate  │  ✅  │   ❌   │  ❌   │    ❌    │    ❌    │
│ Delegate     │  ✅  │   ❌   │  ❌   │    ❌    │    ❌    │
│ LIC Expert   │  ✅  │   ✅   │  ❌   │    ❌    │    ❌    │
│ Policy Docs  │  ❌  │   ✅   │  ❌   │    ❌    │    ❌    │
│ Compare      │  ❌  │   ✅   │  ❌   │    ❌    │    ❌    │
│ Lead CRUD    │  ❌  │   ❌   │  ✅   │    ❌    │    ❌    │
│ AI Scoring   │  ❌  │   ❌   │  ✅   │    ✅    │    ❌    │
│ Customer     │  ❌  │   ❌   │  ❌   │    ✅    │    ❌    │
│ Retention    │  ❌  │   ❌   │  ❌   │    ✅    │    ❌    │
│ Draft Msg    │  ❌  │   ❌   │  ❌   │    ❌    │    ✅    │
│ Compliance   │  ❌  │   ✅   │  ❌   │    ❌    │    ✅    │
│ Context      │  ✅  │   ✅   │  ✅   │    ✅    │    ✅    │
└──────────────┴──────┴────────┴───────┴──────────┴──────────┘
```

## 🎨 UI Components

### Centered Mic (Initial State)
```
Size: 132x132px
Background: Gradient (primary → purple)
Shadow: 2xl
Icon: Mic (64x64px)
Animation: Scale from 0 to 1
Hover: Scale 1.1
```

### Context Summary Card
```
Background: Glass effect
Padding: 16px
Border Radius: 12px
Font Size: 12px
Spacing: 8px between items
```

### Refresh AI Button
```
Position: Top-right of list pages
Icon: Zap (14px)
Text: "Refresh AI"
Background: Glass effect
Hover: Border primary/50
```

### Chat Interface
```
Messages: Gradient bubbles
Input: Frosted glass bar
Mic: Normal size (56x56px)
Send: Primary gradient
Suggestions: Glass chips
```

## 📱 Responsive Behavior

### Mobile (< 768px)
- Centered mic: 120x120px
- Context card: Full width
- Chat bubbles: Max 85% width
- Bottom nav: Always visible

### Tablet (768px - 1024px)
- Centered mic: 132x132px
- Context card: Max 500px
- Chat bubbles: Max 80% width

### Desktop (> 1024px)
- Centered mic: 132x132px
- Context card: Max 600px
- Chat bubbles: Max 70% width
- Centered layout

## 🎊 Success Indicators

### ✅ System Working When:
1. Centered mic appears on AI page
2. Context loads and displays
3. Mic click shows chat
4. Daily briefing appears
5. Voice input works
6. Text input works
7. Agents delegate correctly
8. Refresh AI updates scores
9. Messages check compliance
10. Context persists

### ⚠️ Troubleshoot If:
- Mic doesn't appear → Check frontend running
- Context doesn't load → Check backend running
- Agents don't respond → Check GEMINI_API_KEY
- Refresh doesn't work → Check API endpoint
- Voice doesn't work → Check Whisper server

---

**Visual guide complete! System ready to use! 🚀**
