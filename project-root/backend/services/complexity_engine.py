def calculate_complexity(loop_count: int, max_depth: int, has_recursion: bool) -> tuple:
    """Hybrid complexity logic node."""
    
    if has_recursion:
        return ("Recursion Node", "O(2^n)")
    
    if max_depth >= 3:
        return ("Deeply Nested Algorithm", "O(n^3)")
    elif max_depth == 2:
        return ("Brute Force Node", "O(n^2)")
    elif max_depth == 1:
        return ("Iterative Node", "O(n)")
    
    if loop_count > 0 and max_depth == 0:
        # Fallback if depth detection missed but loops exist
        return ("Pattern Match Node", "O(n)")
        
    return ("Constant Stream", "O(1)")
