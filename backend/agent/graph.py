"""
LangGraph workflow for garden planning agent.
"""
from typing import TypedDict, Literal
from langgraph.graph import StateGraph, END
from agent.models import PlanRequest, PlanResponse, LayoutPlan, PotPlacement, CareTask
from agent.tools import (
    parse_plants,
    check_sunlight,
    layout_planner,
    generate_care_calendar,
    build_final_json,
)
from llm_client import get_client
import sys
import os

# Add parent directory to path for imports
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


class AgentState(TypedDict):
    """State passed between graph nodes."""
    request: PlanRequest
    parsed_plants: dict
    sunlight_analysis: dict
    layout: dict
    care_calendar: list
    warnings: list
    recommendations: str
    final_json: dict
    iteration: int
    should_reflect: bool
    errors: list


async def planner_node(state: AgentState) -> AgentState:
    """Initial planning node - validates input and sets up state."""
    request = state["request"]
    
    # Basic validation
    errors = []
    if not request.plants:
        errors.append("No plants selected")
    if request.balcony_size.length <= 0 or request.balcony_size.width <= 0:
        errors.append("Invalid balcony dimensions")
    if request.balcony_size.length * request.balcony_size.width < 0.5:
        errors.append("Balcony too small (minimum 0.5 m²)")
    
    state["errors"] = errors
    state["iteration"] = 0
    state["should_reflect"] = False
    state["warnings"] = []
    
    if errors:
        return state
    
    return state


async def check_plants_node(state: AgentState) -> AgentState:
    """Parse and validate plant list."""
    request = state["request"]
    
    parsed_result = parse_plants(request.plants)
    state["parsed_plants"] = parsed_result
    state["warnings"].extend(parsed_result.get("warnings", []))
    
    # Use LLM to enhance plant recommendations
    client = get_client()
    try:
        prompt = f"""Analyze these plants for a balcony garden: {', '.join(request.plants)}.
Provide brief compatibility notes and any special considerations.
Keep response under 100 words."""
        
        llm_response = await client.generate_text(prompt, temperature=0.3)
        state["parsed_plants"]["llm_notes"] = llm_response
    except Exception as e:
        state["warnings"].append(f"Could not get AI plant analysis: {str(e)}")
    
    return state


async def sunlight_node(state: AgentState) -> AgentState:
    """Check sunlight compatibility."""
    request = state["request"]
    plants = state["parsed_plants"].get("plants", [])
    
    sunlight_result = check_sunlight(
        plants,
        request.orientation,
        request.sunlight,
    )
    state["sunlight_analysis"] = sunlight_result
    state["warnings"].extend(sunlight_result.get("issues", []))
    
    # Use LLM to suggest optimal positioning
    client = get_client()
    try:
        prompt = f"""Given a {request.orientation}-facing balcony with {request.sunlight} sunlight,
suggest optimal plant placement for: {', '.join(request.plants)}.
Consider sunlight patterns throughout the day. Keep response under 80 words."""
        
        llm_response = await client.generate_text(prompt, temperature=0.3)
        state["sunlight_analysis"]["llm_positioning"] = llm_response
    except Exception as e:
        state["warnings"].append(f"Could not get AI positioning suggestions: {str(e)}")
    
    return state


async def layout_node(state: AgentState) -> AgentState:
    """Generate optimized layout."""
    request = state["request"]
    plants = state["parsed_plants"].get("plants", [])
    sunlight_analysis = state.get("sunlight_analysis", {})
    
    balcony_size = {
        "length": request.balcony_size.length,
        "width": request.balcony_size.width,
    }
    
    layout_result = layout_planner(balcony_size, plants, sunlight_analysis)
    state["layout"] = layout_result
    
    # Use LLM to refine layout
    client = get_client()
    try:
        prompt = f"""Create an optimized garden layout for a {request.balcony_size.length}x{request.balcony_size.width}m
{request.orientation}-facing balcony with these plants: {', '.join(request.plants)}.
Consider pot sizes, spacing, and accessibility. Keep response under 100 words."""
        
        llm_response = await client.generate_text(prompt, temperature=0.3)
        state["layout"]["llm_notes"] = llm_response
    except Exception as e:
        state["warnings"].append(f"Could not get AI layout suggestions: {str(e)}")
    
    return state


async def calendar_node(state: AgentState) -> AgentState:
    """Generate care calendar."""
    request = state["request"]
    plants = state["parsed_plants"].get("plants", [])
    
    calendar_result = generate_care_calendar(plants)
    state["care_calendar"] = calendar_result
    
    # Use LLM to enhance care schedule
    client = get_client()
    try:
        prompt = f"""Create a detailed 12-week care calendar for these balcony plants: {', '.join(request.plants)}.
Include watering frequency, fertilizing schedule, and pest management.
Keep response concise and practical."""
        
        llm_response = await client.generate_text(prompt, temperature=0.3)
        state["care_calendar"].append({"llm_enhancements": llm_response})
    except Exception as e:
        state["warnings"].append(f"Could not get AI care suggestions: {str(e)}")
    
    return state


async def report_node(state: AgentState) -> AgentState:
    """Generate final report and build JSON."""
    request = state["request"]
    
    # Build final JSON structure
    final_json = build_final_json(
        state["layout"],
        state["parsed_plants"].get("plants", []),
        state["care_calendar"],
        state["warnings"],
    )
    
    # Use LLM to generate recommendations
    client = get_client()
    try:
        summary_prompt = f"""Create a comprehensive garden plan summary:
- Balcony: {request.balcony_size.length}x{request.balcony_size.width}m, {request.orientation}-facing, {request.sunlight} sun
- Plants: {', '.join(request.plants)}
- Layout: {state['layout'].get('total_pots', 0)} pots
- Warnings: {len(state['warnings'])} issues found

Provide a brief, encouraging summary with key recommendations (under 150 words)."""
        
        recommendations = await client.generate_text(summary_prompt, temperature=0.5)
        final_json["recommendations"] = recommendations
        state["recommendations"] = recommendations
    except Exception as e:
        final_json["recommendations"] = "Garden plan generated successfully."
        state["recommendations"] = "Garden plan generated successfully."
        state["warnings"].append(f"Could not generate AI recommendations: {str(e)}")
    
    state["final_json"] = final_json
    return state


async def reflect_node(state: AgentState) -> AgentState:
    """Reflect on the plan quality and decide if refinement is needed."""
    iteration = state.get("iteration", 0)
    
    # Only reflect if we haven't done it yet and there are warnings
    if iteration == 0 and state.get("warnings"):
        client = get_client()
        try:
            warnings_text = "\n".join(state["warnings"])
            prompt = f"""Review this garden plan and identify if any critical issues need addressing:
Warnings: {warnings_text}

Respond with 'YES' if the plan needs refinement, 'NO' if it's acceptable as-is."""
            
            response = await client.generate_text(prompt, temperature=0.2)
            should_reflect = "yes" in response.lower()
            
            if should_reflect and iteration < 1:  # Limit to one reflection
                state["should_reflect"] = True
                state["iteration"] = iteration + 1
                return state
        
        except Exception as e:
            # On error, don't reflect
            pass
    
    state["should_reflect"] = False
    return state


def should_continue(state: AgentState) -> Literal["reflect_flow", "end"]:
    """Conditional edge: decide whether to reflect or end."""
    if state.get("should_reflect", False) and state.get("iteration", 0) < 2:
        return "reflect_flow"
    return "end"


async def refine_node(state: AgentState) -> AgentState:
    """Refine the plan based on reflection."""
    # Use LLM to suggest refinements
    client = get_client()
    try:
        warnings_text = "\n".join(state["warnings"])
        prompt = f"""Based on these warnings, suggest specific refinements to improve the garden plan:
{warnings_text}

Provide actionable suggestions (under 100 words)."""
        
        refinements = await client.generate_text(prompt, temperature=0.4)
        
        # Update layout notes with refinements
        if "layout" in state:
            state["layout"]["refinements"] = refinements
        
        # Clear some warnings if addressed
        state["warnings"] = [w for w in state["warnings"] if "critical" not in w.lower()]
    
    except Exception as e:
        state["warnings"].append(f"Could not generate refinements: {str(e)}")
    
    # After refinement, regenerate report
    return await report_node(state)


def create_garden_plan_graph():
    """Create the LangGraph workflow."""
    workflow = StateGraph(AgentState)
    
    # Add nodes
    workflow.add_node("planner", planner_node)
    workflow.add_node("check_plants", check_plants_node)
    workflow.add_node("sunlight", sunlight_node)
    workflow.add_node("layout", layout_node)
    workflow.add_node("calendar", calendar_node)
    workflow.add_node("report", report_node)
    workflow.add_node("reflect", reflect_node)
    workflow.add_node("refine", refine_node)
    
    # Define edges
    workflow.set_entry_point("planner")
    workflow.add_edge("planner", "check_plants")
    workflow.add_edge("check_plants", "sunlight")
    workflow.add_edge("sunlight", "layout")
    workflow.add_edge("layout", "calendar")
    workflow.add_edge("calendar", "reflect")
    
    # Conditional edge from reflect
    workflow.add_conditional_edges(
        "reflect",
        should_continue,
        {
            "reflect_flow": "refine",
            "end": "report",
        }
    )
    
    workflow.add_edge("refine", "report")
    workflow.add_edge("report", END)
    
    return workflow.compile()


async def create_garden_plan(request: PlanRequest) -> PlanResponse:
    """
    Main function to create a garden plan using the LangGraph workflow.
    
    Args:
        request: Garden plan request with balcony details and plants
        
    Returns:
        Complete garden plan response
    """
    # Initialize state
    initial_state: AgentState = {
        "request": request,
        "parsed_plants": {},
        "sunlight_analysis": {},
        "layout": {},
        "care_calendar": [],
        "warnings": [],
        "recommendations": "",
        "final_json": {},
        "iteration": 0,
        "should_reflect": False,
        "errors": [],
    }
    
    # Run the graph
    graph = create_garden_plan_graph()
    final_state = await graph.ainvoke(initial_state)
    
    # Check for errors
    if final_state.get("errors"):
        raise Exception(f"Errors in plan generation: {final_state['errors']}")
    
    # Build response from final JSON
    final_json = final_state["final_json"]
    layout_data = final_json["layout"]
    
    # Convert pot dicts to PotPlacement objects
    pots_list = []
    for pot_dict in layout_data.get("pots", []):
        pots_list.append(PotPlacement(**pot_dict))
    
    layout_plan = LayoutPlan(
        total_pots=layout_data.get("total_pots", 0),
        pots=pots_list,
        total_area_used=layout_data.get("total_area_used", 0.0),
        notes=layout_data.get("notes") or layout_data.get("llm_notes"),
    )
    
    # Convert care calendar
    care_tasks = []
    for task_dict in final_json.get("care_calendar", []):
        if "week" in task_dict:  # Skip LLM enhancements entry
            care_tasks.append(CareTask(**task_dict))
    
    return PlanResponse(
        layout=layout_plan,
        plants=final_json.get("plants", []),
        pot_sizes=final_json.get("pot_sizes", {}),
        care_calendar=care_tasks,
        warnings=final_state.get("warnings", []),
        recommendations=final_json.get("recommendations"),
        estimated_yield=None,
    )
