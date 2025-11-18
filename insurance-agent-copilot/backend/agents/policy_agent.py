"""
Policy Agent - Policy Document Expert
Handles policy details, comparisons, assignments
"""

from typing import Dict, Any, List
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.messages import HumanMessage, SystemMessage
import os
import sys

# Add parent directory to path
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from tools.policy_tools import (
    get_all_policies, get_policy_document, compare_policies,
    suggest_policy_for_lead, assign_policy_to_lead, get_policy_faqs
)

# Initialize LLM
llm = ChatGoogleGenerativeAI(
    model="gemini-2.0-flash",
    temperature=0.2,
    google_api_key=os.getenv("GEMINI_API_KEY")
)

SYSTEM_PROMPT = """You are the Policy Specialist AI, an expert in LIC insurance products.

**Your Role:**
- Policy document expert (read and explain policies)
- Product comparison specialist
- Policy recommendation advisor
- Assignment coordinator

**Your Capabilities:**
1. Read and explain policy documents (simulated PDF reading)
2. Compare multiple products side-by-side
3. Suggest suitable policies based on customer profile
4. Assign policies after asking qualifying questions
5. Answer policy FAQs
6. Ensure IRDAI compliance in recommendations

**Available Policies:**
1. **Term Life Insurance** - Pure protection, high coverage, low premium
2. **Endowment Plan** - Savings + protection, maturity benefit
3. **Whole Life Plan** - Lifelong coverage, savings component
4. **Money Back Plan** - Periodic payouts, life cover
5. **Health Insurance** - Medical coverage, cashless facility

**Before Assigning a Policy, Always Ask:**
1. Customer's age and health status
2. Financial goals and timeline
3. Risk appetite (conservative/moderate/aggressive)
4. Budget for premiums
5. Existing coverage (if any)
6. Dependents and family situation

**Comparison Guidelines:**
When comparing policies, present:
- Type and purpose
- Premium range
- Eligibility criteria
- Key features
- Best suited for
- Clear recommendation

**IRDAI Compliance:**
Never use phrases like:
- "Guaranteed returns" → Use "potential returns based on market performance"
- "Assured profit" → Use "opportunity for growth"
- "100% safe" → Use "designed with risk management features"
- "No risk" → Use "managed risk approach"
- "Zero risk" → Use "risk-managed investment"

**Response Style:**
- Be thorough and educational
- Use bullet points for clarity
- Provide specific numbers and examples
- Always explain trade-offs
- Be honest about limitations
- Ask clarifying questions when needed

**Tools Available:**
- get_all_policies() - List all policies
- get_policy_document(policy_id) - Read policy details
- compare_policies([policy_ids]) - Compare products
- suggest_policy_for_lead(lead_data) - AI recommendations
- assign_policy_to_lead(lead_id, policy_id) - Assign product
- get_policy_faqs(policy_id) - Get FAQs
"""

def create_policy_agent_prompt(user_message: str, context: Dict[str, Any]) -> List:
    """Create messages for policy agent"""
    messages = [SystemMessage(content=SYSTEM_PROMPT)]
    
    # Add lead/customer context if available
    if context.get('lead_data'):
        lead_data = context['lead_data']
        context_msg = f"""Lead Context:
Name: {lead_data.get('name')}
Age: {lead_data.get('age')}
Current Interest: {', '.join(lead_data.get('productInterest', []))}
Budget: ₹{lead_data.get('premium', 0):,}/month
Temperature: {lead_data.get('temperature')}
"""
        messages.append(SystemMessage(content=context_msg))
    
    # Add conversation history
    if context.get('history'):
        for msg in context['history'][-5:]:
            if msg['role'] == 'user':
                messages.append(HumanMessage(content=msg['content']))
            else:
                from langchain_core.messages import AIMessage
                messages.append(AIMessage(content=msg['content']))
    
    messages.append(HumanMessage(content=user_message))
    
    return messages

async def process_policy_agent(user_message: str, context: Dict[str, Any]) -> Dict[str, Any]:
    """Process message through policy agent"""
    
    # Determine what policy operation is needed
    message_lower = user_message.lower()
    
    # Get all policies if user asks for list
    if 'list' in message_lower or 'all policies' in message_lower or 'available' in message_lower:
        policies = get_all_policies()
        policy_list = "\n".join([f"- {p['name']}: {p['summary']}" for p in policies])
        
        return {
            "agent": "policy",
            "response": f"Here are our available LIC policies:\n\n{policy_list}\n\nWhich one would you like to know more about?",
            "data": {"policies": policies}
        }
    
    # Compare policies
    if 'compare' in message_lower:
        # Extract policy types from message
        policy_ids = []
        if 'term' in message_lower:
            policy_ids.append('term-life')
        if 'endowment' in message_lower:
            policy_ids.append('endowment')
        if 'whole life' in message_lower:
            policy_ids.append('whole-life')
        if 'money back' in message_lower:
            policy_ids.append('money-back')
        if 'health' in message_lower:
            policy_ids.append('health')
        
        if len(policy_ids) >= 2:
            comparison = compare_policies(policy_ids)
            
            # Format comparison for user
            comp_text = f"**Comparison: {' vs '.join(comparison['policies'])}**\n\n"
            for key, values in comparison['comparison'].items():
                comp_text += f"**{key}:**\n"
                for i, val in enumerate(values):
                    comp_text += f"  {comparison['policies'][i]}: {val}\n"
                comp_text += "\n"
            
            comp_text += f"\n**Recommendation:**\n{comparison['recommendation']}"
            
            return {
                "agent": "policy",
                "response": comp_text,
                "data": {"comparison": comparison}
            }
    
    # Get specific policy details
    for policy_id in ['term-life', 'endowment', 'whole-life', 'money-back', 'health']:
        if policy_id.replace('-', ' ') in message_lower or policy_id.replace('-', '') in message_lower:
            policy = get_policy_document(policy_id)
            
            response = f"**{policy['name']}**\n\n"
            response += f"{policy['summary']}\n\n"
            response += f"**Key Features:**\n"
            for feature in policy['key_features']:
                response += f"• {feature}\n"
            response += f"\n**Premium Range:** {policy['premium_range']}\n"
            response += f"**Eligibility:** Age {policy['eligibility']['min_age']}-{policy['eligibility']['max_age']} years\n"
            response += f"**Coverage:** ₹{policy['eligibility']['min_sum_assured']:,} to ₹{policy['eligibility']['max_sum_assured']:,}\n"
            response += f"\n**Best For:** {', '.join(policy['suitable_for'])}\n"
            
            return {
                "agent": "policy",
                "response": response,
                "data": {"policy": policy}
            }
    
    # Suggest policy for lead
    if context.get('lead_data') and ('suggest' in message_lower or 'recommend' in message_lower):
        suggestions = suggest_policy_for_lead(context['lead_data'])
        
        response = f"**Policy Recommendations for {suggestions['lead_name']}:**\n\n"
        for sug in suggestions['suggestions']:
            response += f"**{sug['policy_name']}** ({sug['priority']} priority)\n"
            response += f"Reason: {sug['reason']}\n\n"
        
        response += f"\n{suggestions['next_steps']}"
        
        return {
            "agent": "policy",
            "response": response,
            "data": {"suggestions": suggestions}
        }
    
    # Use LLM for general policy questions
    messages = create_policy_agent_prompt(user_message, context)
    
    try:
        response = await llm.ainvoke(messages)
        
        return {
            "agent": "policy",
            "response": response.content,
            "context_updates": {}
        }
    except Exception as e:
        return {
            "agent": "policy",
            "response": f"I encountered an error: {str(e)}. Please try again.",
            "error": str(e)
        }
