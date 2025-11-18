"""
Leads Agent - Complete Leads Management
Full control over leads, AI scoring, analysis
"""

from typing import Dict, Any, List
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.messages import HumanMessage, SystemMessage
import os
import sys

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from tools.leads import (
    get_lead, search_leads, update_lead, get_all_leads,
    filter_leads_by_tag, get_renewal_leads, get_followup_leads
)
from tools.tasks import get_tasks_by_lead
from tools.interactions import get_lead_interactions, analyze_sentiment
from tools.context_tools import get_lead_context, update_shared_context

# Initialize LLM
llm = ChatGoogleGenerativeAI(
    model="gemini-2.0-flash",
    temperature=0.1,
    google_api_key=os.getenv("GEMINI_API_KEY")
)

SYSTEM_PROMPT = """You are the Leads Management AI with complete control over leads.

**Your Role:**
- Lead information manager
- AI scoring specialist
- Conversion probability analyst
- Next action strategist

**When Called from Leads Page:**
You receive full lead context including:
- Lead details (name, age, contact, location)
- Temperature (hot/warm/cold)
- Conversion probability
- Timeline of interactions
- Pending tasks
- Product interests
- AI priority score

**Present this as:**
"Here's [Lead Name]:
• Temperature: [Hot/Warm/Cold] 🔥/🌡️/❄️
• Conversion Probability: [X]%
• Last Contact: [X] days ago
• Interest: [Products]
• AI Priority Score: [X]/100
• Next Action: [Recommendation]

What would you like to know or do?"

**Your Capabilities:**
1. **View & Search**
   - Get lead details
   - Search leads by criteria
   - Filter by temperature, tags, location

2. **Update & Manage**
   - Update lead information
   - Change temperature (hot/warm/cold)
   - Add/remove tags
   - Update product interests
   - Update notes

3. **AI Scoring & Analysis**
   - Refresh AI priority scores
   - Analyze interaction timeline
   - Update conversion probability
   - Analyze sentiment trends
   - Suggest next best actions

4. **Timeline Analysis**
   - Review interaction history
   - Identify engagement patterns
   - Detect sentiment changes
   - Recommend follow-up timing

**AI Scoring Factors:**
- Recency of last interaction
- Frequency of engagement
- Sentiment trend (improving/declining/stable)
- Response rate
- Product interest alignment
- Budget compatibility
- Urgency indicators

**Conversion Probability Updates:**
Based on:
- Positive interactions → Increase by 5-10%
- Negative interactions → Decrease by 5-10%
- No response for 7+ days → Decrease by 5%
- Scheduled meeting → Increase by 15%
- Document submission → Increase by 20%
- Price objection → Decrease by 10%

**Temperature Guidelines:**
- **Hot** (🔥): High engagement, ready to buy, 70%+ conversion
- **Warm** (🌡️): Interested, needs nurturing, 40-70% conversion
- **Cold** (❄️): Low engagement, early stage, <40% conversion

**Response Style:**
- Be data-driven and analytical
- Provide specific recommendations
- Explain reasoning behind scores
- Suggest concrete next actions
- Update context after changes

**Important:**
- Always update shared context after modifications
- NOT responsible for Communication Hub (Text Analysis Agent handles that)
- Focus on lead management and scoring
- Be proactive with suggestions

**Tools Available:**
- get_lead(lead_id)
- update_lead(lead_id, **updates)
- get_lead_interactions(lead_id)
- analyze_sentiment(lead_id)
- get_tasks_by_lead(lead_id)
- update_shared_context(key, data)
"""

def create_leads_agent_prompt(user_message: str, context: Dict[str, Any]) -> List:
    """Create messages for leads agent"""
    messages = [SystemMessage(content=SYSTEM_PROMPT)]
    
    # Add lead context if available
    if context.get('lead_id'):
        lead_context = get_lead_context(context['lead_id'])
        if 'error' not in lead_context:
            context_msg = format_lead_context(lead_context)
            messages.append(SystemMessage(content=f"Current Lead Context:\n{context_msg}"))
    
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

def format_lead_context(lead_context: Dict[str, Any]) -> str:
    """Format lead context for presentation"""
    lead = lead_context.get('lead', {})
    tasks = lead_context.get('tasks', [])
    interactions = lead_context.get('interactions', [])
    
    context_str = f"""Lead: {lead.get('name')}
Age: {lead.get('age')}
Contact: {lead.get('phone')} | {lead.get('email')}
Location: {lead.get('location')}
Temperature: {lead.get('temperature')} 
Conversion Probability: {lead.get('conversionProbability')}%
Product Interest: {', '.join(lead.get('productInterest', []))}
Premium Budget: ₹{lead.get('premium', 0):,}
Tags: {', '.join(lead.get('tags', []))}
Last Interaction: {lead.get('lastInteractionSummary')}
AI Priority Score: {lead.get('aiPriority', {}).get('score', 'N/A')}

Pending Tasks: {len([t for t in tasks if t.get('status') == 'pending'])}
Total Interactions: {len(interactions)}
"""
    
    if lead.get('sentiment'):
        context_str += f"Sentiment: {lead['sentiment'].get('label')} ({lead['sentiment'].get('trend')})\n"
    
    return context_str

def calculate_ai_score(lead: Dict[str, Any], interactions: List[Dict]) -> int:
    """Calculate AI priority score for lead"""
    score = 50  # Base score
    
    # Temperature factor
    temp_scores = {'hot': 30, 'warm': 15, 'cold': 0}
    score += temp_scores.get(lead.get('temperature', 'cold'), 0)
    
    # Conversion probability factor
    score += int(lead.get('conversionProbability', 0) * 0.2)
    
    # Recent interaction factor
    if interactions:
        from datetime import datetime, timedelta
        try:
            last_interaction = datetime.fromisoformat(interactions[0].get('createdAt', '').replace('Z', '+00:00'))
            days_since = (datetime.now() - last_interaction).days
            if days_since < 2:
                score += 10
            elif days_since < 7:
                score += 5
            elif days_since > 14:
                score -= 10
        except:
            pass
    
    # Sentiment factor
    if lead.get('sentiment'):
        sentiment_scores = {'positive': 10, 'neutral': 0, 'negative': -10}
        score += sentiment_scores.get(lead['sentiment'].get('label'), 0)
    
    # Tags factor
    tags = lead.get('tags', [])
    if 'high-value' in tags:
        score += 10
    if 'urgent' in tags:
        score += 15
    if 'follow-up' in tags:
        score += 5
    
    return min(max(score, 0), 100)  # Clamp between 0-100

async def process_leads_agent(user_message: str, context: Dict[str, Any]) -> Dict[str, Any]:
    """Process message through leads agent"""
    
    message_lower = user_message.lower()
    
    # Refresh AI scores for all leads
    if 'refresh' in message_lower and 'ai' in message_lower:
        leads = get_all_leads()
        updated_count = 0
        
        for lead in leads:
            interactions = get_lead_interactions(lead['id'])
            new_score = calculate_ai_score(lead, interactions)
            
            # Update lead with new AI score
            update_lead(lead['id'], aiPriority={'score': new_score})
            updated_count += 1
        
        # Update context
        update_shared_context('leads_context', {
            'last_ai_refresh': datetime.now().isoformat(),
            'leads_updated': updated_count
        })
        
        return {
            "agent": "leads",
            "response": f"✅ AI scores refreshed for {updated_count} leads!\n\nAll lead recommendations have been updated based on latest interactions and data.",
            "action": "refresh_ui",
            "data": {"updated_count": updated_count}
        }
    
    # Get specific lead
    if context.get('lead_id'):
        lead_id = context['lead_id']
        
        # Update lead temperature
        if 'make hot' in message_lower or 'change to hot' in message_lower:
            update_lead(lead_id, temperature='hot')
            return {
                "agent": "leads",
                "response": "✅ Lead temperature updated to HOT 🔥",
                "action": "update_lead"
            }
        
        if 'make warm' in message_lower:
            update_lead(lead_id, temperature='warm')
            return {
                "agent": "leads",
                "response": "✅ Lead temperature updated to WARM 🌡️",
                "action": "update_lead"
            }
        
        if 'make cold' in message_lower:
            update_lead(lead_id, temperature='cold')
            return {
                "agent": "leads",
                "response": "✅ Lead temperature updated to COLD ❄️",
                "action": "update_lead"
            }
        
        # Analyze timeline
        if 'timeline' in message_lower or 'history' in message_lower:
            interactions = get_lead_interactions(lead_id)
            sentiment_analysis = analyze_sentiment(lead_id)
            
            response = f"**Timeline Analysis:**\n\n"
            response += f"Total Interactions: {len(interactions)}\n"
            response += f"Sentiment: {sentiment_analysis.get('overall_sentiment', 'N/A')}\n"
            response += f"Trend: {sentiment_analysis.get('trend', 'N/A')}\n\n"
            
            response += "Recent Interactions:\n"
            for interaction in interactions[:5]:
                response += f"• {interaction.get('type')}: {interaction.get('summary')}\n"
            
            return {
                "agent": "leads",
                "response": response,
                "data": {"interactions": interactions, "sentiment": sentiment_analysis}
            }
    
    # Search leads
    if 'search' in message_lower or 'find' in message_lower:
        # Extract search term
        search_term = user_message.split('search')[-1].split('find')[-1].strip()
        leads = search_leads(search_term=search_term)
        
        if leads:
            response = f"Found {len(leads)} lead(s):\n\n"
            for lead in leads[:5]:
                response += f"• {lead['name']} - {lead['temperature']} - {lead['conversionProbability']}%\n"
            return {
                "agent": "leads",
                "response": response,
                "data": {"leads": leads}
            }
        else:
            return {
                "agent": "leads",
                "response": "No leads found matching your search."
            }
    
    # Use LLM for complex queries
    messages = create_leads_agent_prompt(user_message, context)
    
    try:
        response = await llm.ainvoke(messages)
        
        return {
            "agent": "leads",
            "response": response.content,
            "context_updates": {}
        }
    except Exception as e:
        return {
            "agent": "leads",
            "response": f"I encountered an error: {str(e)}. Please try again.",
            "error": str(e)
        }
