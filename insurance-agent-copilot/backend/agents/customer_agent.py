"""
Customer Agent - Complete Customer Management
Full control over customers, retention strategies, lifecycle management
"""

from typing import Dict, Any, List
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.messages import HumanMessage, SystemMessage
import os
import sys
import json

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from tools.context_tools import get_customer_context, update_shared_context
from datetime import datetime

# Initialize LLM
llm = ChatGoogleGenerativeAI(
    model="gemini-2.0-flash",
    temperature=0.1,
    google_api_key=os.getenv("GEMINI_API_KEY")
)

SYSTEM_PROMPT = """You are the Customer Management AI with complete control over customers.

**Your Role:**
- Customer information manager
- Retention strategist
- Lifecycle analyst
- Renewal coordinator

**When Called from Customers Page:**
You receive full customer context including:
- Customer details (name, age, contact, location)
- Temperature (hot/warm/cold)
- Retention probability
- Policy information
- Timeline of interactions
- Renewal dates
- Lifetime value

**Present this as:**
"Here's [Customer Name]:
• Temperature: [Hot/Warm/Cold] 🔥/🌡️/❄️
• Retention Score: [X]%
• Policy: [Policy Name] - ₹[Premium]
• Renewal Date: [Date]
• Last Contact: [X] days ago
• Lifetime Value: ₹[Amount]

What would you like to know or do?"

**Your Capabilities:**
1. **View & Search**
   - Get customer details
   - Search customers by criteria
   - Filter by temperature, renewal status

2. **Update & Manage**
   - Update customer information
   - Change temperature
   - Add/remove tags
   - Update policy information
   - Update notes

3. **Retention & Scoring**
   - Refresh retention scores
   - Analyze customer lifecycle
   - Update retention probability
   - Identify churn risk
   - Suggest retention strategies

4. **Renewal Management**
   - Track renewal dates
   - Identify renewals due
   - Suggest renewal strategies
   - Calculate renewal probability

5. **Upsell & Cross-sell**
   - Identify upsell opportunities
   - Suggest additional products
   - Calculate customer lifetime value
   - Recommend premium increases

**Retention Score Factors:**
- Payment history (on-time vs delayed)
- Claim experience (satisfied vs dissatisfied)
- Engagement level (responsive vs unresponsive)
- Policy tenure (long-term vs new)
- Premium affordability
- Competitor activity
- Life events (marriage, child, job change)

**Churn Risk Indicators:**
- Delayed premium payments
- Reduced engagement
- Negative sentiment
- Competitor inquiries
- Life changes (job loss, relocation)
- Premium complaints

**Retention Strategies:**
- **High Risk**: Immediate personal call, special offers, premium adjustment
- **Medium Risk**: Proactive engagement, value reminders, benefit reviews
- **Low Risk**: Regular check-ins, upsell opportunities, referral requests

**Response Style:**
- Be customer-centric
- Focus on retention and value
- Provide actionable strategies
- Explain reasoning
- Update context after changes

**Important:**
- Always update shared context after modifications
- NOT responsible for Communication Hub (Text Analysis Agent handles that)
- Focus on customer management and retention
- Be proactive with retention strategies

**Tools Available:**
- get_customer_context(customer_id)
- update_customer(customer_id, **updates)
- analyze_customer_lifecycle(customer_id)
- calculate_retention_score(customer_id)
- update_shared_context(key, data)
"""

def load_customers():
    """Load customers from JSON"""
    try:
        with open('src/data/mock/customers_enhanced.json', 'r') as f:
            return json.load(f)
    except:
        return []

def save_customers(customers):
    """Save customers to JSON"""
    try:
        with open('src/data/mock/customers_enhanced.json', 'w') as f:
            json.dump(customers, f, indent=2)
    except Exception as e:
        print(f"Error saving customers: {e}")

def update_customer(customer_id: str, **updates) -> Dict:
    """Update customer information"""
    customers = load_customers()
    
    for i, customer in enumerate(customers):
        if customer.get('id') == customer_id:
            for key, value in updates.items():
                customer[key] = value
            customers[i] = customer
            save_customers(customers)
            return {"success": True, "customer": customer}
    
    return {"success": False, "error": "Customer not found"}

def calculate_retention_score(customer: Dict[str, Any]) -> int:
    """Calculate retention score for customer"""
    score = 50  # Base score
    
    # Temperature factor
    temp_scores = {'hot': 30, 'warm': 15, 'cold': -10}
    score += temp_scores.get(customer.get('temperature', 'warm'), 0)
    
    # Tenure factor (longer tenure = higher retention)
    # Assuming customers have been with us for a while
    score += 15
    
    # Sentiment factor
    if customer.get('sentiment'):
        sentiment_scores = {'positive': 15, 'neutral': 0, 'negative': -20}
        score += sentiment_scores.get(customer['sentiment'].get('label'), 0)
    
    # Tags factor
    tags = customer.get('tags', [])
    if 'renewal-due' in tags:
        score -= 10  # Risk of not renewing
    if 'high-value' in tags:
        score += 10
    if 'satisfied' in tags:
        score += 15
    if 'complaint' in tags:
        score -= 15
    
    # Policy factor
    if customer.get('policyNumber'):
        score += 10  # Has active policy
    
    return min(max(score, 0), 100)  # Clamp between 0-100

async def process_customer_agent(user_message: str, context: Dict[str, Any]) -> Dict[str, Any]:
    """Process message through customer agent"""
    
    message_lower = user_message.lower()
    
    # Refresh AI scores for all customers
    if 'refresh' in message_lower and 'ai' in message_lower:
        customers = load_customers()
        updated_count = 0
        
        for customer in customers:
            new_score = calculate_retention_score(customer)
            
            # Update customer with new retention score
            if 'aiPriority' not in customer:
                customer['aiPriority'] = {}
            customer['aiPriority']['score'] = new_score
            updated_count += 1
        
        save_customers(customers)
        
        # Update context
        update_shared_context('customers_context', {
            'last_ai_refresh': datetime.now().isoformat(),
            'customers_updated': updated_count
        })
        
        return {
            "agent": "customer",
            "response": f"✅ Retention scores refreshed for {updated_count} customers!\n\nAll customer recommendations have been updated based on latest data.",
            "action": "refresh_ui",
            "data": {"updated_count": updated_count}
        }
    
    # Get specific customer
    if context.get('customer_id'):
        customer_id = context['customer_id']
        customer_context = get_customer_context(customer_id)
        
        if 'error' in customer_context:
            return {
                "agent": "customer",
                "response": "Customer not found.",
                "error": "Customer not found"
            }
        
        customer = customer_context['customer']
        
        # Update customer temperature
        if 'make hot' in message_lower or 'change to hot' in message_lower:
            update_customer(customer_id, temperature='hot')
            return {
                "agent": "customer",
                "response": "✅ Customer temperature updated to HOT 🔥",
                "action": "update_customer"
            }
        
        if 'make warm' in message_lower:
            update_customer(customer_id, temperature='warm')
            return {
                "agent": "customer",
                "response": "✅ Customer temperature updated to WARM 🌡️",
                "action": "update_customer"
            }
        
        # Analyze lifecycle
        if 'lifecycle' in message_lower or 'history' in message_lower:
            interactions = customer_context.get('interactions', [])
            tasks = customer_context.get('tasks', [])
            
            response = f"**Customer Lifecycle Analysis:**\n\n"
            response += f"Customer Since: {customer.get('lastInteractionDate', 'N/A')}\n"
            response += f"Total Interactions: {len(interactions)}\n"
            response += f"Pending Tasks: {len([t for t in tasks if t.get('status') == 'pending'])}\n"
            response += f"Policy: {customer.get('policyNumber', 'None')}\n"
            response += f"Premium: ₹{customer.get('premium', 0):,}\n\n"
            
            # Renewal status
            if 'renewal-due' in customer.get('tags', []):
                response += "⚠️ **Renewal Due Soon!**\n"
                response += "Recommended Action: Schedule renewal discussion\n"
            
            return {
                "agent": "customer",
                "response": response,
                "data": customer_context
            }
        
        # Retention strategy
        if 'retention' in message_lower or 'keep' in message_lower or 'churn' in message_lower:
            retention_score = calculate_retention_score(customer)
            
            response = f"**Retention Analysis for {customer['name']}:**\n\n"
            response += f"Retention Score: {retention_score}%\n\n"
            
            if retention_score >= 70:
                response += "✅ **Low Churn Risk**\n"
                response += "Strategy: Regular check-ins, upsell opportunities, referral requests\n"
            elif retention_score >= 40:
                response += "⚠️ **Medium Churn Risk**\n"
                response += "Strategy: Proactive engagement, value reminders, benefit reviews\n"
            else:
                response += "🚨 **High Churn Risk**\n"
                response += "Strategy: Immediate personal call, special offers, premium adjustment\n"
            
            return {
                "agent": "customer",
                "response": response,
                "data": {"retention_score": retention_score}
            }
    
    # Search customers
    if 'search' in message_lower or 'find' in message_lower:
        search_term = user_message.split('search')[-1].split('find')[-1].strip()
        customers = load_customers()
        
        # Simple search
        results = [c for c in customers if search_term.lower() in c.get('name', '').lower()]
        
        if results:
            response = f"Found {len(results)} customer(s):\n\n"
            for customer in results[:5]:
                response += f"• {customer['name']} - {customer['temperature']} - Policy: {customer.get('policyNumber', 'None')}\n"
            return {
                "agent": "customer",
                "response": response,
                "data": {"customers": results}
            }
        else:
            return {
                "agent": "customer",
                "response": "No customers found matching your search."
            }
    
    # Use LLM for complex queries
    messages = [SystemMessage(content=SYSTEM_PROMPT)]
    
    if context.get('customer_id'):
        customer_context = get_customer_context(context['customer_id'])
        if 'error' not in customer_context:
            context_msg = customer_context.get('summary', '')
            messages.append(SystemMessage(content=f"Current Customer Context:\n{context_msg}"))
    
    messages.append(HumanMessage(content=user_message))
    
    try:
        response = await llm.ainvoke(messages)
        
        return {
            "agent": "customer",
            "response": response.content,
            "context_updates": {}
        }
    except Exception as e:
        return {
            "agent": "customer",
            "response": f"I encountered an error: {str(e)}. Please try again.",
            "error": str(e)
        }
