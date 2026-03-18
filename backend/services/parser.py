import ast
import re

class CodeNodeVisitor(ast.NodeVisitor):
    def __init__(self):
        self.loop_count = 0
        self.max_depth = 0
        self.current_depth = 0
        self.has_recursion = False
        self.functions = []
        self.redundant_vars = []
        self.nested_blocks = 0
        self.assignments = {}

    def visit_Assign(self, node):
        # Detect redundant variables (assigned but identical to previous)
        for target in node.targets:
            if isinstance(target, ast.Name):
                var_name = target.id
                val_repr = ast.dump(node.value)
                if self.assignments.get(var_name) == val_repr:
                    self.redundant_vars.append(var_name)
                self.assignments[var_name] = val_repr
        self.generic_visit(node)

    def visit_FunctionDef(self, node):
        prev_depth = self.max_depth
        self.max_depth = 0
        self.current_depth = 0
        self.generic_visit(node)
        
        for b_node in ast.walk(node):
            if isinstance(b_node, ast.Call) and isinstance(b_node.func, ast.Name):
                if b_node.func.id == node.name:
                    self.has_recursion = True
                    break
        
        func_complexity = self.get_complexity_str(self.max_depth)
        self.functions.append({
            "name": node.name,
            "complexity": func_complexity,
            "lines": len(node.body)
        })
        self.max_depth = max(prev_depth, self.max_depth)

    def visit_For(self, node):
        self.loop_count += 1
        self.current_depth += 1
        if self.current_depth >= 3: self.nested_blocks += 1
        self.max_depth = max(self.max_depth, self.current_depth)
        self.generic_visit(node)
        self.current_depth -= 1

    def visit_While(self, node):
        self.loop_count += 1
        self.current_depth += 1
        if self.current_depth >= 3: self.nested_blocks += 1
        self.max_depth = max(self.max_depth, self.current_depth)
        self.generic_visit(node)
        self.current_depth -= 1

    def visit_If(self, node):
        # Nested Ifs detection
        self.current_depth += 1
        if self.current_depth >= 3: self.nested_blocks += 1
        self.generic_visit(node)
        self.current_depth -= 1

    def get_complexity_str(self, depth):
        if depth == 0: return "O(1)"
        if depth == 1: return "O(n)"
        return f"O(n^{depth})"

def parse_code_to_nodes(code: str, language: str) -> dict:
    """Uses Python's AST module to detect structure, loops, recursion, and redundancy."""
    if language != "Python":
        loops = len(re.findall(r'\b(for|while)\b', code))
        return {
            "loop_count": loops,
            "max_depth": 1 if loops > 0 else 0,
            "has_recursion": "recursion" in code.lower(),
            "functions": [],
            "redundant_vars": [],
            "nested_blocks": 0
        }
        
    try:
        tree = ast.parse(code)
        visitor = CodeNodeVisitor()
        visitor.visit(tree)
        return {
            "loop_count": visitor.loop_count,
            "max_depth": visitor.max_depth,
            "has_recursion": visitor.has_recursion,
            "functions": visitor.functions,
            "redundant_vars": list(set(visitor.redundant_vars)),
            "nested_blocks": visitor.nested_blocks
        }
    except Exception:
        return {"loop_count": 0, "max_depth": 0, "has_recursion": False, "functions": [], "redundant_vars": [], "nested_blocks": 0}
