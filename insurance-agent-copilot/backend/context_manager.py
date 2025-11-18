"""
Context Manager for Multi-Agent System
Provides shared context storage and retrieval for all agents
"""

import json
import os
from typing import Dict, Any, Optional
from datetime import datetime

class ContextManager:
    """Manages shared context across all agents"""
    
    def __init__(self, data_dir: str = "src/data/mock"):
        self.data_dir = data_dir
        self.context_file = os.path.join(data_dir, "agent_context.json")
        self._ensure_context_file()
    
    def _ensure_context_file(self):
        """Ensure context file exists"""
        if not os.path.exists(self.context_file):
            initial_context = {
                "last_updated": datetime.now().isoformat(),
                "user_session": {},
                "leads_context": {},
                "customers_context": {},
                "tasks_context": {},
                "messages_context": {},
                "policy_context": {}
            }
            self._save_context(initial_context)
    
    def _load_context(self) -> Dict[str, Any]:
        """Load context from file"""
        try:
            with open(self.context_file, 'r') as f:
                return json.load(f)
        except:
            return {}
    
    def _save_context(self, context: Dict[str, Any]):
        """Save context to file"""
        context["last_updated"] = datetime.now().isoformat()
        with open(self.context_file, 'w') as f:
            json.dump(context, f, indent=2)
    
    def get_context(self, key: Optional[str] = None) -> Any:
        """
        Get context data
        
        Args:
            key: Specific key to retrieve, or None for all context
            
        Returns:
            Context data
        """
        context = self._load_context()
        if key:
            return context.get(key, {})
        return context
    
    def update_context(self, key: str, data: Any):
        """
        Update context data
        
        Args:
            key: Context key to update
            data: Data to store
        """
        context = self._load_context()
        context[key] = data
        self._save_context(context)
    
    def merge_context(self, key: str, data: Dict[str, Any]):
        """
        Merge data into existing context
        
        Args:
            key: Context key to merge into
            data: Data to merge
        """
        context = self._load_context()
        if key not in context:
            context[key] = {}
        
        if isinstance(context[key], dict) and isinstance(data, dict):
            context[key].update(data)
        else:
            context[key] = data
        
        self._save_context(context)
    
    def get_user_session_context(self) -> Dict[str, Any]:
        """Get current user session context"""
        return self.get_context("user_session")
    
    def update_user_session(self, data: Dict[str, Any]):
        """Update user session context"""
        self.merge_context("user_session", data)
    
    def get_leads_summary(self) -> Dict[str, Any]:
        """Get summary of all leads"""
        from tools.leads import get_all_leads
        from tools.tasks import get_all_tasks
        
        leads = get_all_leads()
        tasks = get_all_tasks()
        
        # Get hot leads
        hot_leads = [l for l in leads if l.get('temperature') == 'hot']
        
        # Get leads needing follow-up
        followup_leads = [l for l in leads if 'follow-up' in l.get('tags', [])]
        
        # Get renewal leads
        renewal_leads = [l for l in leads if 'renewal-due' in l.get('tags', [])]
        
        # Get pending tasks for leads
        lead_tasks = [t for t in tasks if t.get('status') == 'pending']
        
        return {
            "total_leads": len(leads),
            "hot_leads": len(hot_leads),
            "hot_leads_list": hot_leads[:5],  # Top 5
            "followup_needed": len(followup_leads),
            "followup_list": followup_leads[:5],
            "renewals_due": len(renewal_leads),
            "renewal_list": renewal_leads[:3],
            "pending_tasks": len(lead_tasks),
            "urgent_tasks": [t for t in lead_tasks if t.get('priority') == 'urgent']
        }
    
    def get_customers_summary(self) -> Dict[str, Any]:
        """Get summary of all customers"""
        # Load customers data
        customers_file = os.path.join(self.data_dir, "customers_enhanced.json")
        try:
            with open(customers_file, 'r') as f:
                customers = json.load(f)
        except:
            customers = []
        
        # Get hot customers
        hot_customers = [c for c in customers if c.get('temperature') == 'hot']
        
        # Get customers needing follow-up
        followup_customers = [c for c in customers if 'follow-up' in c.get('tags', [])]
        
        return {
            "total_customers": len(customers),
            "hot_customers": len(hot_customers),
            "hot_customers_list": hot_customers[:5],
            "followup_needed": len(followup_customers),
            "followup_list": followup_customers[:5]
        }
    
    def get_daily_context(self) -> Dict[str, Any]:
        """Get comprehensive daily context for root agent"""
        leads_summary = self.get_leads_summary()
        customers_summary = self.get_customers_summary()
        
        return {
            "date": datetime.now().strftime("%Y-%m-%d"),
            "time": datetime.now().strftime("%H:%M"),
            "leads": leads_summary,
            "customers": customers_summary,
            "priority_actions": self._get_priority_actions(leads_summary, customers_summary)
        }
    
    def _get_priority_actions(self, leads_summary: Dict, customers_summary: Dict) -> list:
        """Generate priority actions for the day"""
        actions = []
        
        # Urgent tasks
        if leads_summary.get("urgent_tasks"):
            actions.append({
                "priority": "urgent",
                "action": f"Complete {len(leads_summary['urgent_tasks'])} urgent tasks",
                "details": leads_summary['urgent_tasks']
            })
        
        # Hot leads follow-up
        if leads_summary.get("hot_leads") > 0:
            actions.append({
                "priority": "high",
                "action": f"Follow up with {leads_summary['hot_leads']} hot leads",
                "details": leads_summary.get('hot_leads_list', [])
            })
        
        # Renewals due
        if leads_summary.get("renewals_due") > 0:
            actions.append({
                "priority": "high",
                "action": f"Process {leads_summary['renewals_due']} renewals",
                "details": leads_summary.get('renewal_list', [])
            })
        
        # Follow-ups needed
        if leads_summary.get("followup_needed") > 0:
            actions.append({
                "priority": "medium",
                "action": f"Follow up with {leads_summary['followup_needed']} leads",
                "details": leads_summary.get('followup_list', [])
            })
        
        return actions

# Global context manager instance
context_manager = ContextManager()
