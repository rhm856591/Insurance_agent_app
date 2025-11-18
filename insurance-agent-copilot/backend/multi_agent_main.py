"""
Multi-Agent System Main Entry Point
Orchestrates all specialized agents with shared context
"""

import os
import sys
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from typing import Dict, Any, Optional
from dotenv import load_dotenv
import json
import asyncio

# Load environment
load_dotenv()

# Add current directory to path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Import agents
from agents.root_agent import process_root_agent, should_delegate
from agents.policy_agent import process_policy_agent
from agents.leads_agent import process_leads_agent
from agents.customer_agent import process_customer_agent
from agents.text_analysis_agent import process_text_analysis_agent

# Import context manager
from context_manager import context_manager

# Configure FastAPI
app = FastAPI(title="Insurance Agent Copilot - Multi-Agent System", version="2.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.getenv("CLIENT_URL", "http://localhost:3000")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request Models
class AgentRequest(BaseModel):
    message: str
    context: Optional[Dict[str, Any]] = {}

# Agent routing
AGENT_PROCESSORS = {
    "root": process_root_agent,
    "policy": process_policy_agent,
    "leads": process_leads_agent,
    "customer": process_customer_agent,
    "text_analysis": process_text_analysis_agent
}

@app.get("/")
def root():
    return {
        "name": "Insurance Agent Copilot - Multi-Agent System",
        "version": "2.0.0",
        "agents": {
            "root": "Main orchestrator, LIC expert, delegates to specialists",
            "policy": "Policy documents, comparisons, assignments",
            "leads": "Lead management, AI scoring, analysis",
            "customer": "Customer management, retention, lifecycle",
            "text_analysis": "Message drafting, IRDAI compliance"
        },
        "features": [
            "Shared context across agents",
            "Auto-context loading on entry",
            "Intelligent delegation",
            "IRDAI compliance checking",
            "AI scoring and recommendations"
        ]
    }

@app.get("/health")
def health():
    return {
        "status": "healthy",
        "gemini_configured": bool(os.getenv("GEMINI_API_KEY")),
        "agents_available": list(AGENT_PROCESSORS.keys()),
        "context_manager": "active"
    }

@app.get("/api/daily-context")
async def get_daily_context_endpoint():
    """Get daily context for AI page entry"""
    try:
        daily_context = context_manager.get_daily_context()
        return {
            "success": True,
            "context": daily_context
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/agent")
async def agent_endpoint(request: AgentRequest):
    """Main agent endpoint - routes to appropriate agent"""
    try:
        # Check if this is first interaction (AI page entry)
        is_first_interaction = request.context.get('is_first_interaction', False)
        
        # If first interaction, load daily context
        if is_first_interaction:
            daily_context = context_manager.get_daily_context()
            request.context['daily_context'] = daily_context
        
        # Determine which agent to use
        agent_type = request.context.get('agent', 'root')
        
        # If root agent, check if should delegate
        if agent_type == 'root':
            delegation = should_delegate(request.message, request.context)
            if delegation['delegate']:
                agent_type = delegation['agent']
                request.context['delegation_reason'] = delegation['reason']
        
        # Process with appropriate agent
        processor = AGENT_PROCESSORS.get(agent_type, process_root_agent)
        result = await processor(request.message, request.context)
        
        # If result indicates delegation, process with delegated agent
        if result.get('delegate_to'):
            delegated_agent = result['delegate_to']
            delegated_processor = AGENT_PROCESSORS.get(delegated_agent)
            if delegated_processor:
                result = await delegated_processor(request.message, request.context)
        
        # Update context if needed
        if result.get('context_updates'):
            for key, value in result['context_updates'].items():
                context_manager.update_context(key, value)
        
        # Store last draft if this was text analysis
        if result.get('action') == 'draft_ready':
            request.context['last_draft'] = result.get('data', {})
        
        return {
            "success": True,
            "agent": result.get('agent', agent_type),
            "response": result.get('response', ''),
            "action": result.get('action'),
            "data": result.get('data', {})
        }
        
    except Exception as e:
        print(f"Error in agent endpoint: {e}")
        import traceback
        traceback.print_exc()
        return {
            "success": False,
            "error": str(e),
            "response": "I encountered an error. Please try again."
        }

@app.post("/api/agent/stream")
async def agent_stream_endpoint(request: AgentRequest):
    """Streaming agent endpoint"""
    async def generate():
        try:
            # Check if first interaction
            is_first_interaction = request.context.get('is_first_interaction', False)
            
            if is_first_interaction:
                daily_context = context_manager.get_daily_context()
                request.context['daily_context'] = daily_context
            
            # Determine agent
            agent_type = request.context.get('agent', 'root')
            
            if agent_type == 'root':
                delegation = should_delegate(request.message, request.context)
                if delegation['delegate']:
                    agent_type = delegation['agent']
            
            # Process with agent
            processor = AGENT_PROCESSORS.get(agent_type, process_root_agent)
            result = await processor(request.message, request.context)
            
            # Handle delegation
            if result.get('delegate_to'):
                delegated_agent = result['delegate_to']
                delegated_processor = AGENT_PROCESSORS.get(delegated_agent)
                if delegated_processor:
                    result = await delegated_processor(request.message, request.context)
            
            # Stream response
            response_text = result.get('response', '')
            
            # Send in chunks for streaming effect
            chunk_size = 50
            for i in range(0, len(response_text), chunk_size):
                chunk = response_text[i:i+chunk_size]
                yield f"data: {json.dumps({'type': 'content', 'data': chunk})}\n\n"
                await asyncio.sleep(0.05)  # Small delay for streaming effect
            
            # Send action if any
            if result.get('action'):
                yield f"data: {json.dumps({'type': 'action', 'data': result.get('data', {})})}\n\n"
            
            # Send done
            yield f"data: {json.dumps({'type': 'done'})}\n\n"
            
        except Exception as e:
            yield f"data: {json.dumps({'type': 'error', 'data': str(e)})}\n\n"
    
    return StreamingResponse(generate(), media_type="text/event-stream")

@app.post("/api/refresh-ai-scores")
async def refresh_ai_scores(request: Dict[str, str]):
    """Refresh AI scores for leads or customers"""
    try:
        entity_type = request.get('type', 'leads')  # 'leads' or 'customers'
        
        if entity_type == 'leads':
            result = await process_leads_agent("refresh ai scores", {})
        else:
            result = await process_customer_agent("refresh ai scores", {})
        
        return {
            "success": True,
            "message": result.get('response', ''),
            "data": result.get('data', {})
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Legacy endpoints for compatibility
@app.get("/api/leads")
async def get_leads():
    """Get all leads"""
    from tools.leads import get_all_leads
    return get_all_leads()

@app.get("/api/leads/{lead_id}")
async def get_lead(lead_id: str):
    """Get specific lead"""
    from tools.leads import get_lead as get_lead_tool
    lead = get_lead_tool(lead_id)
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    return lead

@app.get("/api/templates")
async def get_templates():
    """Get all templates"""
    from tools.templates import get_all_templates
    return get_all_templates()

@app.post("/api/compliance/validate")
async def validate_compliance(request: Dict[str, str]):
    """Validate IRDAI compliance"""
    from tools.compliance import check_compliance
    content = request.get('content', '')
    return check_compliance(content)

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 5000))
    uvicorn.run(app, host="0.0.0.0", port=port)
