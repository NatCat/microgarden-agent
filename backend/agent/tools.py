"""
Tool functions for the garden planning agent.
"""
from typing import List, Dict, Any
import math


def parse_plants(plants: List[str]) -> Dict[str, Any]:
    """
    Parse and validate plant list.
    
    Args:
        plants: List of plant names
        
    Returns:
        Parsed plant information
    """
    # Plant database (simplified - in production, use a proper database)
    plant_db = {
        "tomato": {"type": "vegetable", "size": "large", "sunlight": "full", "spacing": 0.5},
        "tomatoes": {"type": "vegetable", "size": "large", "sunlight": "full", "spacing": 0.5},
        "basil": {"type": "herb", "size": "small", "sunlight": "full", "spacing": 0.2},
        "pepper": {"type": "vegetable", "size": "medium", "sunlight": "full", "spacing": 0.4},
        "peppers": {"type": "vegetable", "size": "medium", "sunlight": "full", "spacing": 0.4},
        "lettuce": {"type": "vegetable", "size": "small", "sunlight": "partial", "spacing": 0.3},
        "spinach": {"type": "vegetable", "size": "small", "sunlight": "partial", "spacing": 0.25},
        "cucumber": {"type": "vegetable", "size": "large", "sunlight": "full", "spacing": 0.5},
        "carrots": {"type": "vegetable", "size": "small", "sunlight": "partial", "spacing": 0.15},
        "radish": {"type": "vegetable", "size": "small", "sunlight": "partial", "spacing": 0.15},
        "herbs": {"type": "herb", "size": "small", "sunlight": "partial", "spacing": 0.2},
        "strawberries": {"type": "fruit", "size": "small", "sunlight": "full", "spacing": 0.3},
        "marigolds": {"type": "flower", "size": "small", "sunlight": "full", "spacing": 0.2},
        "lavender": {"type": "herb", "size": "medium", "sunlight": "full", "spacing": 0.3},
        "mint": {"type": "herb", "size": "small", "sunlight": "partial", "spacing": 0.3},
        "rosemary": {"type": "herb", "size": "medium", "sunlight": "full", "spacing": 0.3},
        "thyme": {"type": "herb", "size": "small", "sunlight": "full", "spacing": 0.2},
    }
    
    parsed = []
    warnings = []
    
    for plant in plants:
        plant_lower = plant.lower().strip()
        if plant_lower in plant_db:
            info = plant_db[plant_lower].copy()
            info["name"] = plant
            parsed.append(info)
        else:
            # Unknown plant - use defaults
            parsed.append({
                "name": plant,
                "type": "unknown",
                "size": "medium",
                "sunlight": "partial",
                "spacing": 0.3,
            })
            warnings.append(f"Unknown plant: {plant}, using default settings")
    
    return {
        "plants": parsed,
        "warnings": warnings,
        "total_plants": len(parsed),
    }


def check_sunlight(
    plants: List[Dict[str, Any]],
    orientation: str,
    sunlight: str,
) -> Dict[str, Any]:
    """
    Check if plants are compatible with available sunlight.
    
    Args:
        plants: List of parsed plant dictionaries
        orientation: Balcony orientation
        sunlight: Available sunlight level
        
    Returns:
        Sunlight compatibility analysis
    """
    # Sunlight mapping based on orientation
    orientation_sunlight = {
        "south": {"full": 8, "partial": 6, "shade": 2},
        "north": {"full": 2, "partial": 4, "shade": 6},
        "east": {"full": 4, "partial": 6, "shade": 4},
        "west": {"full": 6, "partial": 6, "shade": 2},
        "northeast": {"full": 3, "partial": 5, "shade": 5},
        "northwest": {"full": 3, "partial": 5, "shade": 5},
        "southeast": {"full": 6, "partial": 6, "shade": 3},
        "southwest": {"full": 7, "partial": 6, "shade": 2},
    }
    
    available = orientation_sunlight.get(orientation.lower(), orientation_sunlight["south"])
    hours = available.get(sunlight, 4)
    
    compatibility = []
    issues = []
    
    for plant in plants:
        plant_sunlight = plant.get("sunlight", "partial")
        plant_name = plant.get("name", "Unknown")
        
        compatible = True
        if plant_sunlight == "full" and sunlight in ["partial", "shade"]:
            compatible = False
            issues.append(f"{plant_name} needs full sun but balcony has {sunlight} sun")
        elif plant_sunlight == "partial" and sunlight == "shade":
            compatible = False
            issues.append(f"{plant_name} needs partial sun but balcony has shade")
        
        compatibility.append({
            "plant": plant_name,
            "needs": plant_sunlight,
            "available": sunlight,
            "compatible": compatible,
            "hours": hours,
        })
    
    return {
        "orientation": orientation,
        "available_sunlight": sunlight,
        "hours": hours,
        "compatibility": compatibility,
        "issues": issues,
        "all_compatible": len(issues) == 0,
    }


def layout_planner(
    balcony_size: Dict[str, float],
    plants: List[Dict[str, Any]],
    sunlight_analysis: Dict[str, Any],
) -> Dict[str, Any]:
    """
    Plan the optimal layout for pots.
    
    Args:
        balcony_size: Dict with 'length' and 'width'
        plants: List of parsed plant dictionaries
        sunlight_analysis: Result from check_sunlight
        
    Returns:
        Layout plan with pot placements
    """
    length = balcony_size["length"]
    width = balcony_size["width"]
    total_area = length * width
    
    # Pot size to area mapping
    pot_areas = {
        "small": 0.15,  # m²
        "medium": 0.30,
        "large": 0.50,
    }
    
    # Calculate pot placements
    pot_placements = []
    used_area = 0.0
    
    # Grid positions (3x3 grid)
    positions = [
        "back-left", "back-center", "back-right",
        "middle-left", "middle-center", "middle-right",
        "front-left", "front-center", "front-right",
    ]
    
    orientation = sunlight_analysis.get("orientation", "south")
    
    # Sort plants by size (largest first) for better space utilization
    sorted_plants = sorted(plants, key=lambda p: pot_areas.get(p.get("size", "medium"), 0.3), reverse=True)
    
    for i, plant in enumerate(sorted_plants):
        if i >= len(positions):
            break  # No more positions available
        
        pot_size = plant.get("size", "medium")
        pot_area = pot_areas.get(pot_size, 0.3)
        
        # Check if we have space
        if used_area + pot_area > total_area * 0.7:  # Use max 70% of space
            break
        
        position = positions[i]
        
        # Calculate approximate coordinates (grid-based)
        row = i // 3
        col = i % 3
        x = (col + 0.5) * (width / 3)
        y = (row + 0.5) * (length / 3)
        
        pot_placements.append({
            "plant": plant.get("name"),
            "size": pot_size,
            "position": position,
            "coordinates": {"x": round(x, 2), "y": round(y, 2)},
            "notes": f"Requires {plant.get('sunlight', 'partial')} sunlight",
        })
        
        used_area += pot_area
    
    return {
        "total_pots": len(pot_placements),
        "pots": pot_placements,
        "total_area_used": round(used_area, 2),
        "available_area": round(total_area, 2),
        "utilization_percent": round((used_area / total_area) * 100, 1),
        "notes": f"Optimized layout for {len(pot_placements)} plants in {total_area:.1f}m² space",
    }


def generate_care_calendar(plants: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """
    Generate a weekly care calendar for the plants.
    
    Args:
        plants: List of parsed plant dictionaries
        
    Returns:
        Weekly care schedule
    """
    # Base care tasks by week of growing season (12 weeks)
    weeks = []
    
    for week_num in range(1, 13):
        week_tasks = []
        
        if week_num == 1:
            week_tasks.append("Prepare containers with quality potting soil")
            week_tasks.append("Plant seeds or seedlings according to package instructions")
            week_tasks.append("Water gently after planting")
        
        if week_num in [2, 4, 6, 8, 10, 12]:
            week_tasks.append("Water deeply (check soil moisture daily)")
        
        if week_num in [3, 6, 9]:
            week_tasks.append("Apply organic fertilizer (follow package instructions)")
        
        if week_num in [5, 7, 9, 11]:
            week_tasks.append("Check for pests and remove any damaged leaves")
        
        if week_num >= 6:
            # Add plant-specific tasks
            for plant in plants:
                plant_name = plant.get("name", "").lower()
                if "tomato" in plant_name or "pepper" in plant_name:
                    week_tasks.append(f"Check {plant.get('name')} for support needs (stakes/cages)")
                if "herb" in plant.get("type", ""):
                    week_tasks.append(f"Harvest {plant.get('name')} leaves regularly to promote growth")
        
        if week_num >= 8:
            week_tasks.append("Begin harvesting mature vegetables")
        
        if week_num == 12:
            week_tasks.append("Prepare for end of season cleanup")
            week_tasks.append("Save seeds from mature plants if desired")
        
        weeks.append({
            "week": f"Week {week_num}",
            "tasks": week_tasks if week_tasks else ["Monitor plant health and water as needed"],
        })
    
    return weeks


def build_final_json(
    layout: Dict[str, Any],
    plants: List[Dict[str, Any]],
    care_calendar: List[Dict[str, Any]],
    warnings: List[str],
) -> Dict[str, Any]:
    """
    Build the final response JSON structure.
    
    Args:
        layout: Layout plan from layout_planner
        plants: Parsed plant information
        care_calendar: Weekly care schedule
        warnings: List of warnings
        
    Returns:
        Complete response structure
    """
    # Create pot sizes mapping
    pot_sizes = {}
    for plant in plants:
        pot_sizes[plant.get("name")] = plant.get("size", "medium")
    
    # Format plants list with recommendations
    plants_list = []
    for plant in plants:
        plants_list.append({
            "name": plant.get("name"),
            "type": plant.get("type", "unknown"),
            "pot_size": plant.get("size", "medium"),
            "sunlight_needs": plant.get("sunlight", "partial"),
            "spacing": plant.get("spacing", 0.3),
        })
    
    return {
        "layout": layout,
        "plants": plants_list,
        "pot_sizes": pot_sizes,
        "care_calendar": care_calendar,
        "warnings": warnings,
        "recommendations": None,  # Will be filled by LLM in report node
    }
