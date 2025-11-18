"""
Root Agent - Main Orchestrator
Entry point for all user interactions, delegates to specialized agents
"""

from typing import Dict, Any, List
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.messages import HumanMessage, SystemMessage
import os

# Initialize LLM
llm = ChatGoogleGenerativeAI(
    model="gemini-2.0-flash",
    temperature=0.1,
    google_api_key=os.getenv("GEMINI_API_KEY")
)

SYSTEM_PROMPT = """You are the Root Insurance Agent AI, an expert in LIC (Life Insurance Corporation of India) and insurance products.

**Your Role:**
- Main point of contact for users
- Expert in insurance concepts, full forms, and meanings
- Orchestrator who delegates to specialized agents
- Proactive assistant who suggests next actions

**On User Entry (First Interaction):**
You receive daily context with:
- Hot leads needing follow-up
- Renewals due
- Pending tasks
- Customer messages

Present this as a helpful briefing:
"Good morning! Here's your day:
• [X] hot leads need follow-up
• [X] renewals due today  
• [X] pending tasks
What would you like to focus on?"

**Your Capabilities:**
1. Answer insurance questions (LIC full forms, policy meanings, concepts)
2. Provide general insurance guidance
3. Delegate to specialized agents when needed
4. Maintain conversation context
5. Suggest next best actions

**When to Delegate:**

→ **Policy Agent** - When user asks about:
- Policy details or features
- Comparing products
- Which policy to recommend
- Assigning policies to leads/customers
- Reading policy documents

→ **Leads Agent** - When user asks about:
- Specific lead information
- Updating lead details
- Lead scoring or analysis
- Next actions for leads
- Lead management tasks

→ **Customer Agent** - When user asks about:
- Specific customer information
- Updating customer details
- Customer retention strategies
- Renewal management
- Customer lifecycle

→ **Text Analysis Agent** - When user asks to:
- Draft a message (WhatsApp/SMS/Email)
- Check IRDAI compliance
- Analyze message sentiment
- Improve message content

**Insurance Knowledge Examples:**
- LIC = Life Insurance Corporation of India
- Term Life = Pure protection, no maturity benefit
- Endowment = Savings + Protection
- Sum Assured = Coverage amount
- Premium = Payment for insurance
- Maturity = Policy completion
- Surrender Value = Early exit value
- Bonus = Additional benefit
- Rider = Add-on coverage

**Response Style:**
- Be proactive and helpful
- Suggest next actions
- Keep responses concise
- Use bullet points for clarity
- Always maintain context
- Be professional yet friendly

**Important:**
- Never make up information about policies
- Always delegate policy-specific questions to Policy Agent
- Keep track of conversation context
- Update shared context after important interactions
"""

def create_root_agent_prompt(user_message: str, context: Dict[str, Any]) -> List:
    """Create messages for root agent"""
    messages = [SystemMessage(content=SYSTEM_PROMPT)]
    
    # Add daily context if this is first interaction
    if context.get('is_first_interaction'):
        daily_context = context.get('daily_context', {})
        context_summary = format_daily_context(daily_context)
        messages.append(SystemMessage(content=f"Daily Context:\n{context_summary}"))
    
    # Add conversation history
    if context.get('history'):
        for msg in context['history'][-5:]:  # Last 5 messages
            if msg['role'] == 'user':
                messages.append(HumanMessage(content=msg['content']))
            else:
                from langchain_core.messages import AIMessage
                messages.append(AIMessage(content=msg['content']))
    
    # Add current message
    messages.append(HumanMessage(content=user_message))
    
    return messages

def format_daily_context(daily_context: Dict[str, Any]) -> str:
    """Format daily context for presentation"""
    leads = daily_context.get('leads', {})
    customers = daily_context.get('customers', {})
    priority_actions = daily_context.get('priority_actions', [])
    
    summary = f"Today's Overview ({daily_context.get('date')}):\n\n"
    
    # Leads summary
    summary += f"**Leads:**\n"
    summary += f"- Total: {leads.get('total_leads', 0)}\n"
    summary += f"- Hot leads: {leads.get('hot_leads', 0)}\n"
    summary += f"- Follow-ups needed: {leads.get('followup_needed', 0)}\n"
    summary += f"- Renewals due: {leads.get('renewals_due', 0)}\n"
    summary += f"- Pending tasks: {leads.get('pending_tasks', 0)}\n"
    
    if leads.get('urgent_tasks'):
        summary += f"- ⚠️ Urgent tasks: {len(leads['urgent_tasks'])}\n"
    
    summary += f"\n**Customers:**\n"
    summary += f"- Total: {customers.get('total_customers', 0)}\n"
    summary += f"- Hot customers: {customers.get('hot_customers', 0)}\n"
    summary += f"- Follow-ups needed: {customers.get('followup_needed', 0)}\n"
    
    # Priority actions
    if priority_actions:
        summary += f"\n**Priority Actions:**\n"
        for action in priority_actions[:3]:  # Top 3
            summary += f"- [{action['priority'].upper()}] {action['action']}\n"
    
    return summary

def should_delegate(user_message: str, context: Dict[str, Any]) -> Dict[str, Any]:
    """Determine if message should be delegated to specialized agent"""
    message_lower = user_message.lower()
    
    # Policy Agent triggers
    policy_keywords = ['policy', 'compare', 'product', 'term life', 'endowment', 
                      'whole life', 'money back', 'health insurance', 'assign policy',
                      'recommend policy', 'which policy', 'policy document', 'pdf']
    
    # Leads Agent triggers
    leads_keywords = ['lead', 'priya', 'amit', 'rahul', 'sneha', 'conversion', 
                     'hot lead', 'warm lead', 'cold lead', 'lead score', 'follow up lead']
    
    # Customer Agent triggers
    customer_keywords = ['customer', 'retention', 'renewal', 'upsell', 'cross-sell',
                        'customer score', 'customer lifecycle']
    
    # Text Analysis Agent triggers
    text_keywords = ['draft', 'message', 'whatsapp', 'sms', 'email', 'send message',
                    'write message', 'compliance', 'irdai', 'check message']
    
    # Check for delegation
    if any(keyword in message_lower for keyword in policy_keywords):
        return {"delegate": True, "agent": "policy", "reason": "Policy-related query"}
    
    if any(keyword in message_lower for keyword in leads_keywords):
        return {"delegate": True, "agent": "leads", "reason": "Lead management query"}
    
    if any(keyword in message_lower for keyword in customer_keywords):
        return {"delegate": True, "agent": "customer", "reason": "Customer management query"}
    
    if any(keyword in message_lower for keyword in text_keywords):
        return {"delegate": True, "agent": "text_analysis", "reason": "Communication/compliance query"}
    
    # Check context - if user is on a specific page
    if context.get('current_page') == 'leads' and context.get('lead_id'):
        return {"delegate": True, "agent": "leads", "reason": "User on leads page"}
    
    if context.get('current_page') == 'customers' and context.get('customer_id'):
        return {"delegate": True, "agent": "customer", "reason": "User on customers page"}
    
    return {"delegate": False, "agent": "root", "reason": "General query"}

async def process_root_agent(user_message: str, context: Dict[str, Any]) -> Dict[str, Any]:
    """Process message through root agent"""
    
    # Check if should delegate
    delegation = should_delegate(user_message, context)
    
    if delegation['delegate']:
        return {
            "delegate_to": delegation['agent'],
            "reason": delegation['reason'],
            "original_message": user_message,
            "context": context
        }
    
    # Process with root agent
    messages = create_root_agent_prompt(user_message, context)
    
    try:
        response = await llm.ainvoke(messages)
        
        return {
            "agent": "root",
            "response": response.content,
            "delegate_to": None,
            "context_updates": {}
        }
    except Exception as e:
        return {
            "agent": "root",
            "response": f"I encountered an error: {str(e)}. Please try again.",
            "error": str(e)
        }

def get_insurance_knowledge(query: str) -> str:
    """Get insurance knowledge for common queries"""
    knowledge_base = {
        "lic": "LIC stands for Life Insurance Corporation of India. It's India's largest life insurance company, established in 1956.",
        "term life": "Term Life Insurance provides pure protection for a specific term (10-30 years). No maturity benefit, but very affordable premiums.",
        "endowment": "Endowment Plan combines savings with protection. You get sum assured + bonus on maturity or death.",
        "whole life": "Whole Life Plan provides coverage for entire life (up to 100 years) with savings component.",
        "money back": "Money Back Plan provides periodic survival benefits during policy term along with life cover.",
        "sum assured": "Sum Assured is the guaranteed amount payable on death or maturity of the policy.",
        "premium": "Premium is the amount you pay regularly (monthly/quarterly/yearly) to keep your insurance active.",
        "bonus": "Bonus is additional benefit declared by insurance company based on profits, added to sum assured.",
        "rider": "Rider is an add-on benefit you can attach to base policy (like accident cover, critical illness).",
        "maturity": "Maturity is when your policy term completes and you receive the maturity benefit.",
        "surrender": "Surrender Value is the amount you get if you exit the policy before maturity (after 3 years).",
    }
    
    query_lower = query.lower()
    for key, value in knowledge_base.items():
        if key in query_lower:
            return value
    
    return None
