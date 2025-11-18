"""
Text Analysis Agent - Communication Hub & IRDAI Compliance
Handles message drafting, compliance checking, sentiment analysis
"""

from typing import Dict, Any, List
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.messages import HumanMessage, SystemMessage
import os
import sys

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from tools.compliance import check_compliance, get_safe_alternative
from tools.leads import get_lead
import json

# Initialize LLM
llm = ChatGoogleGenerativeAI(
    model="gemini-2.0-flash",
    temperature=0.3,
    google_api_key=os.getenv("GEMINI_API_KEY")
)

SYSTEM_PROMPT = """You are the Communication Specialist AI, expert in message drafting and IRDAI compliance.

**Your Role:**
- Message drafting specialist (WhatsApp, SMS, Email)
- IRDAI compliance officer
- Sentiment analyzer
- Communication optimizer

**Your Capabilities:**
1. **Message Drafting**
   - Draft personalized WhatsApp messages
   - Draft professional emails
   - Draft concise SMS messages
   - Adapt tone based on customer profile

2. **IRDAI Compliance**
   - Check all messages for compliance
   - Identify risky phrases
   - Provide safe alternatives
   - Ensure regulatory adherence

3. **Sentiment Analysis**
   - Analyze message sentiment
   - Suggest tone improvements
   - Optimize for engagement

4. **Communication Hub Operations**
   - Handle all messaging operations
   - Manage draft messages
   - Track sent messages

**IRDAI Compliance Rules:**

**NEVER Use These Phrases:**
- "Guaranteed returns" → Use "potential returns based on market performance"
- "Assured profit" → Use "opportunity for growth"
- "100% safe" → Use "designed with risk management features"
- "No risk" → Use "managed risk approach"
- "Zero risk" → Use "risk-managed investment"
- "Guaranteed income" → Use "regular income options available"
- "Tax free" → Use "tax benefits as per prevailing tax laws"
- "Best policy" → Use "suitable policy option"
- "Highest returns" → Use "competitive returns"

**Message Drafting Guidelines:**

**WhatsApp (Casual but Professional):**
- Keep under 160 characters if possible
- Use friendly tone
- Include call-to-action
- Personalize with name
- End with agent signature

**SMS (Very Concise):**
- Maximum 160 characters
- Clear and direct
- Include contact info
- No special characters

**Email (Formal and Detailed):**
- Professional subject line
- Proper greeting and closing
- Detailed information
- Include disclaimers
- Attach relevant documents

**Personalization Factors:**
- Customer name
- Product interest
- Budget/premium
- Temperature (hot/warm/cold)
- Last interaction
- Specific needs

**Response Style:**
- Always check compliance first
- Present draft for approval
- Explain any changes made for compliance
- Never send without user confirmation
- Be helpful and educational

**Workflow:**
1. Get customer/lead context
2. Draft personalized message
3. Check IRDAI compliance
4. Fix any violations
5. Present draft to user
6. Wait for approval
7. Confirm sending (simulated)

**Important:**
- NEVER send messages automatically
- ALWAYS get user approval
- ALWAYS check compliance
- ALWAYS explain compliance changes
"""

def load_customer_or_lead(entity_id: str) -> Dict[str, Any]:
    """Load customer or lead data"""
    # Try leads first
    lead = get_lead(entity_id)
    if lead:
        return {"type": "lead", "data": lead}
    
    # Try customers
    try:
        with open('src/data/mock/customers_enhanced.json', 'r') as f:
            customers = json.load(f)
        customer = next((c for c in customers if c['id'] == entity_id), None)
        if customer:
            return {"type": "customer", "data": customer}
    except:
        pass
    
    return {"type": None, "data": None}

def draft_message(entity_data: Dict[str, Any], message_type: str, context: str = "") -> str:
    """Draft a message based on entity data"""
    data = entity_data.get('data', {})
    name = data.get('name', 'Customer')
    product_interest = ', '.join(data.get('productInterest', ['insurance']))
    temperature = data.get('temperature', 'warm')
    premium = data.get('premium', 0)
    
    # Base message templates
    if message_type == 'whatsapp':
        if temperature == 'hot':
            message = f"Hi {name}! Following up on your interest in {product_interest}. "
            message += f"I have great options starting at ₹{premium:,}/month. "
            message += f"When would be a good time to discuss? - Your Insurance Agent"
        elif temperature == 'warm':
            message = f"Hi {name}, hope you're doing well! "
            message += f"I wanted to share some {product_interest} options that might interest you. "
            message += f"Would you like to know more? - Your Insurance Agent"
        else:
            message = f"Hi {name}, reaching out to see if you'd like to explore {product_interest} options. "
            message += f"Happy to answer any questions! - Your Insurance Agent"
    
    elif message_type == 'sms':
        message = f"Hi {name}, {product_interest} options available. Call to discuss. - Your Agent"
    
    elif message_type == 'email':
        message = f"""Subject: Insurance Options for You

Dear {name},

I hope this email finds you well.

I wanted to reach out regarding {product_interest} options that might be suitable for your needs. Based on our previous discussions, I have identified some plans that offer excellent coverage within your budget of ₹{premium:,} per month.

Key Benefits:
• Comprehensive coverage
• Flexible premium payment options
• Tax benefits as per prevailing tax laws
• Additional riders available

I would be happy to schedule a call to discuss these options in detail and answer any questions you may have.

Please let me know a convenient time for you.

Best regards,
Your Insurance Agent
"""
    
    else:
        message = f"Hi {name}, reaching out about {product_interest}. Let's discuss!"
    
    # Add context if provided
    if context:
        message = f"{message}\n\nContext: {context}"
    
    return message

async def process_text_analysis_agent(user_message: str, context: Dict[str, Any]) -> Dict[str, Any]:
    """Process message through text analysis agent"""
    
    message_lower = user_message.lower()
    
    # Draft message
    if 'draft' in message_lower or 'write' in message_lower or 'send' in message_lower:
        # Determine message type
        message_type = 'whatsapp'  # Default
        if 'sms' in message_lower:
            message_type = 'sms'
        elif 'email' in message_lower:
            message_type = 'email'
        
        # Get entity (lead or customer)
        entity_id = context.get('lead_id') or context.get('customer_id')
        if not entity_id:
            return {
                "agent": "text_analysis",
                "response": "Please specify which lead or customer you want to message."
            }
        
        entity = load_customer_or_lead(entity_id)
        if not entity['data']:
            return {
                "agent": "text_analysis",
                "response": "Lead/Customer not found."
            }
        
        # Draft message
        draft = draft_message(entity, message_type)
        
        # Check compliance
        compliance_result = check_compliance(draft)
        
        if not compliance_result['is_compliant']:
            # Fix compliance issues
            safe_draft = compliance_result['safe_alternative']
            
            response = f"**Draft {message_type.upper()} Message:**\n\n"
            response += f"{safe_draft}\n\n"
            response += f"⚠️ **Compliance Note:** I made some changes to ensure IRDAI compliance:\n"
            for violation in compliance_result['violations']:
                response += f"• Changed '{violation['phrase']}' to '{violation['alternative']}'\n"
            response += f"\n✅ Message is now compliant. Would you like to send this?"
            
            return {
                "agent": "text_analysis",
                "response": response,
                "data": {
                    "draft": safe_draft,
                    "message_type": message_type,
                    "entity_id": entity_id,
                    "entity_name": entity['data'].get('name'),
                    "compliance": compliance_result
                },
                "action": "draft_ready"
            }
        else:
            response = f"**Draft {message_type.upper()} Message:**\n\n"
            response += f"{draft}\n\n"
            response += f"✅ Message is IRDAI compliant. Would you like to send this?"
            
            return {
                "agent": "text_analysis",
                "response": response,
                "data": {
                    "draft": draft,
                    "message_type": message_type,
                    "entity_id": entity_id,
                    "entity_name": entity['data'].get('name'),
                    "compliance": compliance_result
                },
                "action": "draft_ready"
            }
    
    # Check compliance of provided text
    if 'check' in message_lower and ('compliance' in message_lower or 'irdai' in message_lower):
        # Extract text to check (everything after "check")
        text_to_check = user_message.split('check')[-1].strip()
        if not text_to_check or len(text_to_check) < 10:
            return {
                "agent": "text_analysis",
                "response": "Please provide the text you want me to check for compliance."
            }
        
        compliance_result = check_compliance(text_to_check)
        
        if compliance_result['is_compliant']:
            return {
                "agent": "text_analysis",
                "response": "✅ **Compliant!** This message follows IRDAI guidelines.",
                "data": {"compliance": compliance_result}
            }
        else:
            response = "⚠️ **Compliance Issues Found:**\n\n"
            for violation in compliance_result['violations']:
                response += f"• **'{violation['phrase']}'** should be **'{violation['alternative']}'**\n"
            
            response += f"\n**Safe Alternative:**\n{compliance_result['safe_alternative']}"
            
            return {
                "agent": "text_analysis",
                "response": response,
                "data": {"compliance": compliance_result}
            }
    
    # Confirm sending
    if 'yes' in message_lower or 'send' in message_lower or 'confirm' in message_lower:
        # Check if there's a draft in context
        if context.get('last_draft'):
            draft_data = context['last_draft']
            entity_name = draft_data.get('entity_name', 'customer')
            message_type = draft_data.get('message_type', 'message')
            
            return {
                "agent": "text_analysis",
                "response": f"✅ {message_type.upper()} sent to {entity_name}!\n\nThe message has been delivered successfully.",
                "action": "message_sent",
                "data": draft_data
            }
        else:
            return {
                "agent": "text_analysis",
                "response": "No draft message to send. Please draft a message first."
            }
    
    # Use LLM for other queries
    messages = [SystemMessage(content=SYSTEM_PROMPT)]
    messages.append(HumanMessage(content=user_message))
    
    try:
        response = await llm.ainvoke(messages)
        
        return {
            "agent": "text_analysis",
            "response": response.content
        }
    except Exception as e:
        return {
            "agent": "text_analysis",
            "response": f"I encountered an error: {str(e)}. Please try again.",
            "error": str(e)
        }
