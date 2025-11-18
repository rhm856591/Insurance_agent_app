"""
Context Management Tools
Tools for agents to access and update shared context
"""

from typing import Dict, Any, Optional
import sys
import os

# Add parent directory to path
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from context_manager import context_manager

def get_shared_context(key: Optional[str] = None) -> Dict[str, Any]:
    """
    Get shared context data accessible to all agents
    
    Args:
        key: Specific context key (leads_context, customers_context, etc.) or None for all
        
    Returns:
        Context data
    """
    return context_manager.get_context(key)

def update_shared_context(key: str, data: Any) -> Dict[str, str]:
    """
    Update shared context data
    
    Args:
        key: Context key to update
        data: Data to store
        
    Returns:
        Success message
    """
    context_manager.update_context(key, data)
    return {"status": "success", "message": f"Updated context for {key}"}

def merge_shared_context(key: str, data: Dict[str, Any]) -> Dict[str, str]:
    """
    Merge data into existing context
    
    Args:
        key: Context key to merge into
        data: Data to merge
        
    Returns:
        Success message
    """
    context_manager.merge_context(key, data)
    return {"status": "success", "message": f"Merged context for {key}"}

def get_daily_context() -> Dict[str, Any]:
    """
    Get comprehensive daily context including leads, customers, tasks
    Used by root agent on startup
    
    Returns:
        Daily context summary
    """
    return context_manager.get_daily_context()

def get_lead_context(lead_id: str) -> Dict[str, Any]:
    """
    Get full context for a specific lead
    
    Args:
        lead_id: Lead ID
        
    Returns:
        Lead context including history, tasks, messages
    """
    from tools.leads import get_lead
    from tools.tasks import get_tasks_by_lead
    from tools.interactions import get_lead_interactions
    
    lead = get_lead(lead_id)
    if not lead:
        return {"error": "Lead not found"}
    
    tasks = get_tasks_by_lead(lead_id)
    interactions = get_lead_interactions(lead_id)
    
    return {
        "lead": lead,
        "tasks": tasks,
        "interactions": interactions,
        "summary": f"Lead: {lead.get('name')}, Temperature: {lead.get('temperature')}, "
                  f"Conversion Probability: {lead.get('conversionProbability')}%, "
                  f"Last Interaction: {lead.get('lastInteractionSummary')}"
    }

def get_customer_context(customer_id: str) -> Dict[str, Any]:
    """
    Get full context for a specific customer
    
    Args:
        customer_id: Customer ID
        
    Returns:
        Customer context including history, tasks, messages
    """
    import json
    
    # Load customer data
    customers_file = "src/data/mock/customers_enhanced.json"
    try:
        with open(customers_file, 'r') as f:
            customers = json.load(f)
        customer = next((c for c in customers if c['id'] == customer_id), None)
    except:
        return {"error": "Customer not found"}
    
    if not customer:
        return {"error": "Customer not found"}
    
    from tools.tasks import get_tasks_by_lead
    from tools.interactions import get_lead_interactions
    
    tasks = get_tasks_by_lead(customer_id)
    interactions = get_lead_interactions(customer_id)
    
    return {
        "customer": customer,
        "tasks": tasks,
        "interactions": interactions,
        "summary": f"Customer: {customer.get('name')}, Temperature: {customer.get('temperature')}, "
                  f"Conversion Probability: {customer.get('conversionProbability')}%, "
                  f"Last Interaction: {customer.get('lastInteractionSummary')}"
    }
