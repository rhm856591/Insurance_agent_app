"""
Policy Tools for Policy Agent
Tools to read policy PDFs, compare products, assign policies
"""

from typing import Dict, List, Any, Optional
import json
import os

# Mock policy documents database
POLICY_DOCUMENTS = {
    "term-life": {
        "id": "term-life",
        "name": "LIC Term Life Insurance",
        "pdf_url": "https://licindia.in/documents/term-life.pdf",
        "summary": "Pure protection plan with high coverage at affordable premiums",
        "key_features": [
            "High sum assured at low premium",
            "Coverage up to 85 years",
            "Tax benefits under Section 80C and 10(10D)",
            "Optional riders available"
        ],
        "eligibility": {
            "min_age": 18,
            "max_age": 65,
            "min_sum_assured": 500000,
            "max_sum_assured": 50000000
        },
        "premium_range": "₹500 - ₹5000 per month",
        "suitable_for": ["Young professionals", "Families with dependents", "First-time buyers"]
    },
    "endowment": {
        "id": "endowment",
        "name": "LIC Endowment Plan",
        "pdf_url": "https://licindia.in/documents/endowment.pdf",
        "summary": "Savings cum protection plan with maturity benefits",
        "key_features": [
            "Guaranteed maturity benefit",
            "Life cover plus savings",
            "Bonus accumulation",
            "Loan facility available"
        ],
        "eligibility": {
            "min_age": 8,
            "max_age": 55,
            "min_sum_assured": 100000,
            "max_sum_assured": 10000000
        },
        "premium_range": "₹2000 - ₹10000 per month",
        "suitable_for": ["Long-term savers", "Goal-based planning", "Conservative investors"]
    },
    "whole-life": {
        "id": "whole-life",
        "name": "LIC Whole Life Plan",
        "pdf_url": "https://licindia.in/documents/whole-life.pdf",
        "summary": "Lifelong protection with savings component",
        "key_features": [
            "Coverage for entire life",
            "Maturity benefit at 100 years",
            "Loan facility",
            "Bonus participation"
        ],
        "eligibility": {
            "min_age": 8,
            "max_age": 55,
            "min_sum_assured": 100000,
            "max_sum_assured": 10000000
        },
        "premium_range": "₹1500 - ₹8000 per month",
        "suitable_for": ["Estate planning", "Wealth transfer", "Long-term protection"]
    },
    "money-back": {
        "id": "money-back",
        "name": "LIC Money Back Plan",
        "pdf_url": "https://licindia.in/documents/money-back.pdf",
        "summary": "Periodic survival benefits with life cover",
        "key_features": [
            "Periodic payouts during policy term",
            "Life cover throughout",
            "Bonus accumulation",
            "Liquidity at intervals"
        ],
        "eligibility": {
            "min_age": 13,
            "max_age": 50,
            "min_sum_assured": 100000,
            "max_sum_assured": 5000000
        },
        "premium_range": "₹3000 - ₹12000 per month",
        "suitable_for": ["Regular income needs", "Education planning", "Marriage planning"]
    },
    "health": {
        "id": "health",
        "name": "LIC Health Insurance",
        "pdf_url": "https://licindia.in/documents/health.pdf",
        "summary": "Comprehensive health coverage with cashless facility",
        "key_features": [
            "Cashless hospitalization",
            "Pre and post hospitalization",
            "Day care procedures",
            "No claim bonus"
        ],
        "eligibility": {
            "min_age": 18,
            "max_age": 65,
            "min_sum_assured": 100000,
            "max_sum_assured": 5000000
        },
        "premium_range": "₹500 - ₹3000 per month",
        "suitable_for": ["All age groups", "Families", "Senior citizens"]
    }
}

def get_all_policies() -> List[Dict[str, Any]]:
    """
    Get list of all available policies
    
    Returns:
        List of policy documents
    """
    return list(POLICY_DOCUMENTS.values())

def get_policy_document(policy_id: str) -> Dict[str, Any]:
    """
    Get detailed policy document information
    Simulates reading PDF and extracting information
    
    Args:
        policy_id: Policy ID (term-life, endowment, whole-life, money-back, health)
        
    Returns:
        Policy document details
    """
    policy = POLICY_DOCUMENTS.get(policy_id)
    if not policy:
        return {"error": f"Policy {policy_id} not found"}
    
    return {
        **policy,
        "full_details": f"This is the complete information from {policy['pdf_url']}. "
                       f"The policy provides {policy['summary']}. "
                       f"Key features include: {', '.join(policy['key_features'])}. "
                       f"Suitable for: {', '.join(policy['suitable_for'])}."
    }

def compare_policies(policy_ids: List[str]) -> Dict[str, Any]:
    """
    Compare multiple policies side by side
    
    Args:
        policy_ids: List of policy IDs to compare
        
    Returns:
        Comparison matrix
    """
    if len(policy_ids) < 2:
        return {"error": "Need at least 2 policies to compare"}
    
    policies = [POLICY_DOCUMENTS.get(pid) for pid in policy_ids if pid in POLICY_DOCUMENTS]
    
    if len(policies) < 2:
        return {"error": "Invalid policy IDs provided"}
    
    comparison = {
        "policies": [p['name'] for p in policies],
        "comparison": {
            "Type": [p['summary'] for p in policies],
            "Premium Range": [p['premium_range'] for p in policies],
            "Min Age": [p['eligibility']['min_age'] for p in policies],
            "Max Age": [p['eligibility']['max_age'] for p in policies],
            "Min Coverage": [f"₹{p['eligibility']['min_sum_assured']:,}" for p in policies],
            "Max Coverage": [f"₹{p['eligibility']['max_sum_assured']:,}" for p in policies],
            "Key Features": [p['key_features'] for p in policies],
            "Best For": [p['suitable_for'] for p in policies]
        },
        "recommendation": _generate_comparison_recommendation(policies)
    }
    
    return comparison

def _generate_comparison_recommendation(policies: List[Dict]) -> str:
    """Generate recommendation based on policy comparison"""
    recommendations = []
    
    for policy in policies:
        if policy['id'] == 'term-life':
            recommendations.append(f"{policy['name']}: Best for pure protection at lowest cost")
        elif policy['id'] == 'endowment':
            recommendations.append(f"{policy['name']}: Best for savings with protection")
        elif policy['id'] == 'whole-life':
            recommendations.append(f"{policy['name']}: Best for lifelong coverage")
        elif policy['id'] == 'money-back':
            recommendations.append(f"{policy['name']}: Best for periodic liquidity needs")
        elif policy['id'] == 'health':
            recommendations.append(f"{policy['name']}: Essential for medical emergencies")
    
    return " | ".join(recommendations)

def suggest_policy_for_lead(lead_data: Dict[str, Any]) -> Dict[str, Any]:
    """
    Suggest suitable policies based on lead profile
    
    Args:
        lead_data: Lead information including age, income, needs
        
    Returns:
        Policy recommendations
    """
    age = lead_data.get('age', 30)
    product_interest = lead_data.get('productInterest', [])
    premium = lead_data.get('premium', 10000)
    tags = lead_data.get('tags', [])
    
    suggestions = []
    
    # Young professional - Term Life
    if age < 35 and premium < 15000:
        suggestions.append({
            "policy_id": "term-life",
            "policy_name": "LIC Term Life Insurance",
            "reason": "Affordable high coverage for young professionals",
            "priority": "high"
        })
    
    # Savings oriented - Endowment
    if 'savings' in str(product_interest).lower() or premium > 20000:
        suggestions.append({
            "policy_id": "endowment",
            "policy_name": "LIC Endowment Plan",
            "reason": "Combines savings with protection",
            "priority": "medium"
        })
    
    # Health coverage
    if 'health' in str(product_interest).lower() or age > 40:
        suggestions.append({
            "policy_id": "health",
            "policy_name": "LIC Health Insurance",
            "reason": "Essential health coverage",
            "priority": "high"
        })
    
    # Periodic income needs
    if 'money back' in str(product_interest).lower():
        suggestions.append({
            "policy_id": "money-back",
            "policy_name": "LIC Money Back Plan",
            "reason": "Provides periodic payouts",
            "priority": "medium"
        })
    
    return {
        "lead_name": lead_data.get('name'),
        "suggestions": suggestions,
        "next_steps": "Review these options with the lead and gather more information about their specific needs"
    }

def assign_policy_to_lead(lead_id: str, policy_id: str, notes: str = "") -> Dict[str, Any]:
    """
    Assign a policy to a lead
    
    Args:
        lead_id: Lead ID
        policy_id: Policy ID to assign
        notes: Additional notes
        
    Returns:
        Assignment confirmation
    """
    from tools.leads import get_lead, update_lead
    
    lead = get_lead(lead_id)
    if not lead:
        return {"error": "Lead not found"}
    
    policy = POLICY_DOCUMENTS.get(policy_id)
    if not policy:
        return {"error": "Policy not found"}
    
    # Update lead with policy assignment
    current_products = lead.get('productInterest', [])
    if policy['name'] not in current_products:
        current_products.append(policy['name'])
    
    update_lead(lead_id, productInterest=current_products)
    
    return {
        "success": True,
        "message": f"Assigned {policy['name']} to {lead.get('name')}",
        "policy": policy['name'],
        "lead": lead.get('name'),
        "notes": notes,
        "next_action": "Schedule a detailed discussion to explain policy features"
    }

def get_policy_faqs(policy_id: str) -> List[Dict[str, str]]:
    """
    Get frequently asked questions for a policy
    
    Args:
        policy_id: Policy ID
        
    Returns:
        List of FAQs
    """
    faqs = {
        "term-life": [
            {"q": "What is term life insurance?", "a": "Pure protection plan that provides high coverage at affordable premiums for a specific term."},
            {"q": "Do I get money back?", "a": "No, term life is pure protection. No maturity benefit, but premiums are very low."},
            {"q": "Can I convert to other plans?", "a": "Yes, many term plans offer conversion options to endowment or whole life."}
        ],
        "endowment": [
            {"q": "What is endowment plan?", "a": "Savings cum protection plan that provides maturity benefit along with life cover."},
            {"q": "When do I get money?", "a": "You get sum assured plus bonus on maturity or death, whichever is earlier."},
            {"q": "Can I take loan?", "a": "Yes, loan facility is available after 3 years of premium payment."}
        ],
        "health": [
            {"q": "What is covered?", "a": "Hospitalization, pre and post hospitalization, day care procedures, ambulance charges."},
            {"q": "Is there cashless facility?", "a": "Yes, cashless treatment available at network hospitals."},
            {"q": "What about pre-existing diseases?", "a": "Covered after waiting period of 2-4 years depending on condition."}
        ]
    }
    
    return faqs.get(policy_id, [{"q": "No FAQs available", "a": "Please contact support for more information"}])
