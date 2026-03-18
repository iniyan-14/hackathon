import ast
import re

class ComplexityVisitor(ast.NodeVisitor):
    def __init__(self):
        self.max_depth = 0
        self.current_depth = 0
        self.functions = []

    def visit_FunctionDef(self, node):
        prev_max = self.max_depth
        self.max_depth = 0
        self.current_depth = 0
        self.generic_visit(node)
        
        func_complexity = self.get_complexity_str(self.max_depth)
        self.functions.append({
            "name": node.name,
            "complexity": func_complexity,
            "lines": len(node.body)
        })
        self.max_depth = max(prev_max, self.max_depth)

    def visit_For(self, node):
        self.current_depth += 1
        self.max_depth = max(self.max_depth, self.current_depth)
        self.generic_visit(node)
        self.current_depth -= 1

    def visit_While(self, node):
        self.current_depth += 1
        self.max_depth = max(self.max_depth, self.current_depth)
        self.generic_visit(node)
        self.current_depth -= 1

    def get_complexity_str(self, depth):
        if depth == 0: return "O(1)"
        if depth == 1: return "O(n)"
        return f"O(n^{depth})"

def analyze_complexity(code: str, language: str) -> dict:
    """Multi-stage complexity analysis with AST traversal (Python) and regex fallback."""
    insights = []
    functions = []
    
    if language == "Python":
        try:
            tree = ast.parse(code)
            visitor = ComplexityVisitor()
            visitor.visit(tree)
            
            functions = visitor.functions
            max_depth = visitor.max_depth
            time_complexity = visitor.get_complexity_str(max_depth)
            
            # Detect recursion heuristic
            if "def" in code and re.search(r'(\w+)\s*\(.*\).*return.*?\1\s*\(', code, re.DOTALL):
                time_complexity = "O(2^n)"
                insights.append("Recursive branching detected. Potential exponential growth node.")

            method = "AST-Traversed Iteration" if max_depth > 0 else "Constant Flow"
            if "2^n" in time_complexity: method = "Recursion Node"
            elif max_depth >= 2: method = "Brute Force"
            
            return {
                "method": method,
                "time_complexity": time_complexity,
                "confidence": 0.98,
                "functions": functions,
                "insights": insights
            }
        except Exception:
            return analyze_heuristic(code, "Python (Fallback)")
            
    return analyze_heuristic(code, language)

def analyze_heuristic(code: str, language: str) -> dict:
    """Regex-based heuristic analysis for non-Python or partial snippets."""
    loops = len(re.findall(r'\b(for|while)\b', code))
    
    # Generic loop depth heuristic (indentation check for loops)
    lines = code.split('\n')
    max_nest = 0
    current_nest = 0
    for line in lines:
        if "for" in line or "while" in line:
            current_nest += 1
            max_nest = max(max_nest, current_nest)
        elif line.strip() == "}" or (not line.startswith(' ') and not line.startswith('\t') and line.strip()):
            current_nest = 0 # Simple reset heuristic
            
    complexity = "O(1)"
    if max_nest == 1: complexity = "O(n)"
    elif max_nest >= 2: complexity = f"O(n^{max_nest})"
    
    if "recursion" in code.lower() or "fibonacci" in code.lower():
        complexity = "O(2^n)"
        
    return {
        "method": "Heuristic Pattern Match",
        "time_complexity": complexity,
        "confidence": 0.65,
        "functions": [],
        "insights": [f"Language node {language} analyzed via regex pattern matching."]
    }
