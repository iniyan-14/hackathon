import time

# Simple in-memory history node for the current session.
# For production, this would be a Redis or Database Node.
_memory_history = []

def save_analysis_result(result: dict):
    """Saves a neural analysis result to the system memory node."""
    entry = {
        **result,
        "id": f"Node-{int(time.time())}",
        "timestamp": time.time()
    }
    _memory_history.insert(0, entry) # Most recent first
    # Cap memory history to 5 latest records for efficiency
    if len(_memory_history) > 5:
        _memory_history.pop()
    
    return entry

def get_history_nodes():
    """Retrieves the system memory nodes for the current session."""
    return _memory_history
