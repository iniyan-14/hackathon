def suggest_optimization_rewrite(code: str, complexity: str) -> str:
    """Intelligent optimization engine that recommends code-rewrites based on complexity bottlenecks."""
    
    if "n^2" in complexity:
        return """# AGENT SUGGESTION: O(n) HashMap Pattern
# Instead of nested loops, use a lookup dictionary to reach linear O(n).

# OLD LOGIC (O(n^2)):
# for x in dataset1: 
#    for y in dataset2: 
#       if x == y: ...

lookup = {x for x in dataset1}
result = [y for y in dataset2 if y in lookup] # O(n) traversal node
"""
    elif "2^n" in complexity:
        return """# AGENT SUGGESTION: Dynamic Programming / Memoization
# Cache recursive results to avoid exponential branching.

from functools import lru_cache

@lru_cache(maxsize=None)
def neural_solve(n):
    if n < 2: return n
    return neural_solve(n-1) + neural_solve(n-2) # O(n) traversal
"""
    elif "n^3" in complexity:
        return """# AGENT SUGGESTION: Algorithmic Refactor
# Cubic complexity detected. AI recommends a divide-and-conquer approach or 
# a pre-sorting strategy (O(n log n)) node to reduce total iterations.
"""
    return "# AI SUGGESTION: Source Node is currently optimized. Complexity is within stable thresholds."
