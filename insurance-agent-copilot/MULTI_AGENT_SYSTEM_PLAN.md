# Multi-Agent AI System - Implementation Plan

## Overview
Redesign the AI system with 5 specialized agents and a root orchestrator with shared context management.

## Architecture

```
User → AI Page (Mic/Text) → Root Agent → Specialized Agents
                                ↓
                        Shared Context (JSON)
                                ↓
                    [Leads, Customers, Tasks, Messages]
```

## Agents

### 1. Root Agent (Entry Point)
**Purpose**: Main orchestrator, context gathering, delegation

**On Entry**:
- Automatically loads daily context
- Gathers latest leads, customers, messages
- Analyzes tasks and priorities
- Presents daily briefing to user

**Capabilities**:
- LIC and insurance expert (full forms, meanings)
- Delegates to specialized agents
- Maintains conversation context
- Provides general insurance guidance

**Tools**:
- `get_daily_context()` - Get comprehensive daily summary
- `get_shared_context()` - Access shared data
- `update_shared_context()` - Update shared data
- All delegation tools to other agents

**Behavior**:
```
User enters AI page
  ↓
Root Agent loads context
  ↓
"Good morning! Here's your day:
- 3 hot leads need follow-up
- 2 renewals due today
- 5 pending tasks
What would you like to focus on?"
```

### 2. Policy Agent
**Purpose**: Policy document expert, product assignment, comparisons

**Capabilities**:
- Read policy PDFs (simulated)
- Answer Q&A about policies
- Compare multiple products
- Suggest policies based on lead profile
- Assign policies to leads/customers
- Ask qualifying questions before assignment

**Tools**:
- `get_policy_document(policy_id)` - Read policy details
- `compare_policies([policy_ids])` - Compare products
- `suggest_policy_for_lead(lead_data)` - AI recommendations
- `assign_policy_to_lead(lead_id, policy_id)` - Assign product
- `get_policy_faqs(policy_id)` - Get FAQs

**Example Flow**:
```
User: "Compare term life and endowment"
  ↓
Policy Agent reads both PDFs
  ↓
Presents comparison table
  ↓
"Term Life: Best for pure protection at ₹500/month
 Endowment: Best for savings + protection at ₹2000/month
 Which suits your lead better?"
```

### 3. Leads Agent
**Purpose**: Complete control over leads management

**Capabilities**:
- Full CRUD on leads
- Update conversion probability based on timeline
- Update AI scores and recommendations
- Analyze lead interactions
- Suggest next best actions
- Update lead temperature
- Manage lead tags

**Context on Entry**:
- When called from leads page, gets full lead context
- Presents lead summary before user asks
- "Here's Priya Sharma: Hot lead, 78% conversion, last contacted 2 days ago. What would you like to know?"

**Tools**:
- All lead management tools
- `update_lead_ai_score(lead_id)` - Refresh AI recommendations
- `analyze_lead_timeline(lead_id)` - Analyze interaction history
- `suggest_next_action(lead_id)` - AI-powered suggestions
- Context tools for shared data

**Refresh AI Info**:
- Button on leads page triggers this agent
- Re-analyzes all leads
- Updates AI scores, sentiment, recommendations
- Reflects changes immediately on dashboard

**NOT responsible for**: Communication Hub (handled by Text Analysis Agent)

### 4. Customer Agent
**Purpose**: Complete control over customers management

**Capabilities**:
- Full CRUD on customers
- Update conversion/retention probability
- Update AI scores and recommendations
- Analyze customer interactions
- Suggest upsell/cross-sell opportunities
- Manage customer lifecycle

**Context on Entry**:
- When called from customers page, gets full customer context
- Presents customer summary before user asks
- "Here's Amit Patel: Warm customer, renewal due in 30 days, policy value ₹18,000. What would you like to know?"

**Tools**:
- All customer management tools
- `update_customer_ai_score(customer_id)` - Refresh AI recommendations
- `analyze_customer_timeline(customer_id)` - Analyze history
- `suggest_retention_action(customer_id)` - Retention strategies
- Context tools for shared data

**Refresh AI Info**:
- Button on customers page triggers this agent
- Re-analyzes all customers
- Updates AI scores, sentiment, recommendations
- Reflects changes immediately on dashboard

**NOT responsible for**: Communication Hub (handled by Text Analysis Agent)

### 5. Text Analysis Agent
**Purpose**: Communication hub, message drafting, IRDAI compliance

**Capabilities**:
- Draft WhatsApp/SMS/Email messages
- Ensure IRDAI compliance
- Analyze message sentiment
- Suggest message improvements
- Handle all communication hub operations

**Tools**:
- `draft_message(lead_id, message_type, context)` - Generate message
- `check_irdai_compliance(message)` - Validate compliance
- `get_safe_alternative(message)` - Fix non-compliant text
- `analyze_message_sentiment(message)` - Sentiment analysis

**Called by**:
- Root Agent (when user asks to draft message)
- Communication Hub (all message operations)
- Leads/Customer agents (when communication needed)

**Example Flow**:
```
User: "Draft WhatsApp for Priya about term life"
  ↓
Text Analysis Agent:
1. Gets Priya's context
2. Drafts personalized message
3. Checks IRDAI compliance
4. Presents for approval
  ↓
"Hi Priya, following up on your interest in term life coverage.
Based on your profile, I recommend ₹1 crore coverage at ₹500/month.
Would you like to discuss? - Your Agent"
  ↓
"This message is IRDAI compliant. Send?"
```

## Shared Context System

### Context Storage (JSON)
```json
{
  "last_updated": "2024-11-18T19:30:00",
  "user_session": {
    "current_page": "ai",
    "last_lead_viewed": "lead-1",
    "last_customer_viewed": "customer-1",
    "conversation_history": []
  },
  "leads_context": {
    "lead-1": {
      "last_updated": "2024-11-18T19:00:00",
      "ai_score": 92,
      "next_action": "Call today 6-8 PM",
      "sentiment_trend": "improving"
    }
  },
  "customers_context": {
    "customer-1": {
      "last_updated": "2024-11-18T18:00:00",
      "retention_score": 85,
      "renewal_date": "2024-12-15"
    }
  },
  "tasks_context": {
    "pending_count": 5,
    "urgent_count": 2
  },
  "messages_context": {
    "draft_messages": [],
    "sent_today": 3
  },
  "policy_context": {
    "recently_viewed": ["term-life", "endowment"],
    "assigned_today": 2
  }
}
```

### Context Tools (Available to All Agents)
1. `get_shared_context(key)` - Retrieve context
2. `update_shared_context(key, data)` - Update context
3. `merge_shared_context(key, data)` - Merge into context
4. `get_daily_context()` - Get daily summary
5. `get_lead_context(lead_id)` - Get lead details
6. `get_customer_context(customer_id)` - Get customer details

## UI Changes

### AI Page Entry
```
┌─────────────────────────────────────────┐
│                                         │
│              🎤 (Large Mic)             │
│                                         │
│         Click to start speaking         │
│                                         │
│  [Auto-loading daily context...]        │
│                                         │
└─────────────────────────────────────────┘

After mic click:
┌─────────────────────────────────────────┐
│  Good morning! Here's your day:         │
│  • 3 hot leads need follow-up           │
│  • 2 renewals due today                 │
│  • 5 pending tasks                      │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │ Type or speak...          🎤 📤 │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

### Leads Page - AI Button
```
When user clicks AI button on lead profile:
  ↓
Opens AI chat with lead context pre-loaded
  ↓
"Here's Priya Sharma:
- Temperature: Hot (🔥)
- Conversion: 78%
- Last contact: 2 days ago
- Interest: Term Life, Health
- Next action: Call today 6-8 PM

What would you like to know or do?"
```

### Refresh AI Info Button
```
Top of Leads/Customers list:
┌─────────────────────────────────────────┐
│  Leads                    [🔄 Refresh AI]│
├─────────────────────────────────────────┤
│  [Filters...]                           │
│                                         │
│  [Lead cards with AI scores...]         │
└─────────────────────────────────────────┘

On click:
- Triggers Leads/Customer Agent
- Re-analyzes all items
- Updates AI scores
- Shows "AI info refreshed!" toast
```

## Implementation Steps

### Phase 1: Backend Foundation
1. ✅ Create `context_manager.py` - Shared context storage
2. ✅ Create `tools/context_tools.py` - Context access tools
3. ✅ Create `tools/policy_tools.py` - Policy agent tools
4. ⏳ Create `agents/root_agent.py` - Root orchestrator
5. ⏳ Create `agents/policy_agent.py` - Policy specialist
6. ⏳ Create `agents/leads_agent.py` - Leads specialist
7. ⏳ Create `agents/customer_agent.py` - Customer specialist
8. ⏳ Create `agents/text_analysis_agent.py` - Communication specialist

### Phase 2: Agent Integration
1. Update `main.py` to use multi-agent system
2. Add agent routing logic
3. Implement context passing
4. Add daily context loading on startup

### Phase 3: Frontend Updates
1. Update AI page with centered mic
2. Add auto-context loading on entry
3. Add "Refresh AI Info" buttons
4. Update AI button behavior on leads/customers pages
5. Add context-aware chat initialization

### Phase 4: Testing & Refinement
1. Test each agent individually
2. Test agent delegation
3. Test context sharing
4. Test UI flows
5. Refine prompts and responses

## Agent Prompts

### Root Agent System Prompt
```
You are the Root Insurance Agent AI, an expert in LIC and insurance products.

On user entry, you:
1. Load daily context (leads, customers, tasks)
2. Present a helpful summary
3. Ask what the user wants to focus on

You can:
- Answer insurance questions (full forms, meanings, concepts)
- Delegate to specialized agents when needed
- Maintain conversation context
- Provide general guidance

Delegate to:
- Policy Agent: For policy details, comparisons, assignments
- Leads Agent: For lead management, scoring, analysis
- Customer Agent: For customer management, retention
- Text Analysis Agent: For message drafting, compliance

Always be proactive and suggest next actions.
```

### Policy Agent System Prompt
```
You are the Policy Specialist AI, expert in LIC insurance products.

You can:
- Read and explain policy documents
- Compare multiple products
- Suggest suitable policies based on customer profile
- Assign policies after asking qualifying questions
- Answer policy FAQs

Before assigning a policy, always ask:
1. Customer's age and health status
2. Financial goals and timeline
3. Risk appetite
4. Budget for premiums
5. Existing coverage

Be thorough and ensure IRDAI compliance in all recommendations.
```

### Leads Agent System Prompt
```
You are the Leads Management AI, with complete control over leads.

When called from a lead page, you receive full context and should:
1. Present a summary of the lead
2. Ask what the user wants to know or do
3. Suggest next best actions

You can:
- Update lead information
- Refresh AI scores based on new interactions
- Analyze timeline and sentiment
- Update conversion probability
- Suggest follow-up strategies

Always update the shared context after changes.
```

### Customer Agent System Prompt
```
You are the Customer Management AI, with complete control over customers.

When called from a customer page, you receive full context and should:
1. Present a summary of the customer
2. Ask what the user wants to know or do
3. Suggest retention or upsell strategies

You can:
- Update customer information
- Refresh AI scores
- Analyze customer lifecycle
- Update retention probability
- Suggest renewal strategies

Always update the shared context after changes.
```

### Text Analysis Agent System Prompt
```
You are the Communication Specialist AI, expert in message drafting and IRDAI compliance.

You can:
- Draft personalized messages (WhatsApp, SMS, Email)
- Ensure IRDAI compliance
- Analyze message sentiment
- Suggest improvements

Always:
1. Get customer context before drafting
2. Check IRDAI compliance
3. Present draft for approval
4. Never send without user confirmation

Avoid phrases like: "guaranteed returns", "assured profit", "100% safe", "no risk"
```

## Success Metrics

1. **Context Accuracy**: Agents have correct context 100% of time
2. **Delegation**: Root agent correctly delegates 95%+ of time
3. **Compliance**: 100% IRDAI compliance in messages
4. **User Experience**: Proactive suggestions, minimal user input needed
5. **Response Time**: < 3 seconds for agent responses

## Next Steps

1. Complete agent implementations
2. Integrate with existing backend
3. Update frontend UI
4. Test end-to-end flows
5. Deploy and monitor

---

**Status**: Phase 1 - 60% Complete
**Next**: Complete agent implementations
