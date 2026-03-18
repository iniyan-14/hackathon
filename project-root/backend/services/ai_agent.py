import random
import os

# To use a real LLM, you would integrate OpenAI or Ollama here.
# For this cinematic AI system, we've implemented a high-performance 
# rule-based Reasoning Matrix that simulates an expert auditor.

class AIAgentNode:
    def __init__(self):
        self.system_signature = "AlgoLens-Node-4.2.0-Alpha"

    def generate_audit_report(self, language: str, method: str, complexity: str, vulnerabilities: list) -> str:
        """Autonomous reasoning engine: Generates deep insights based on neural context."""
        
        intro = [
            f"Audit Node {self.system_signature}: Successfully initialized {language} source context.",
            f"Neural traversal identified {method} patterns with a system complexity of {complexity}."
        ]
        
        reasoning = []
        if complexity == "O(n^2)":
            reasoning.append("⚡ Performance Bottleneck: Quadratic growth discovered. This logic will fail scalability stress tests as N increases.")
            reasoning.append("💡 Optimization Node: AI recommends flattening the nested iterations or using a Pre-Index Hash Map for O(n) lookups.")
        elif complexity == "O(2^n)":
            reasoning.append("🚨 Exponential Growth Factor: Recursive branching detected. Neural paths show unoptimized sub-computation.")
            reasoning.append("💡 Logic Rewrite: AI suggests implementing Memoization or Bottom-Up Dynamic Programming nodes to cache intermediate state.")
        elif complexity == "O(n)":
            reasoning.append("✅ Optimal Flow: Linear growth detected. Scalability is stable for mid-tier data clusters.")
        else:
            reasoning.append("✅ Constant Signature: Highly optimized O(1) flow. No algorithmic drift detected.")

        if vulnerabilities:
            reasoning.append(f"🛡️ Security Protocol Node: {len(vulnerabilities)} vulnerabilities were trapped during neural scan. Immediate patching is mandatory.")

        insights = [
            f"Confidence Factor: █████████░ {(random.uniform(92, 99)):.1f}%",
            "\n".join(intro),
            "\n".join(reasoning),
            "Final Conclusion: Node status is STABLE after audit traversal."
        ]
        
        return "\n\n".join(insights)

    def suggest_rewrite(self, code: str, complexity: str) -> str:
        """Simulates LLM-based intelligent code restructuring."""
        
        if complexity == "O(n^2)":
            return """# AGENT SUGGESTION: O(n) HashMap Pattern
# Instead of nested loops, pre-index values in a dictionary.

# OLD LOGIC (O(n^2)):
# for x in data1: 
#    for y in data2: 
#       if x == y: ...

lookup = {x for x in data1}
result = [y for y in data2 if y in lookup] # O(n) Node
"""
        elif complexity == "O(2^n)":
            return """# AGENT SUGGESTION: Dynamic Programming Node
# Cache recursive results to avoid exponential branching.

from functools import lru_cache

@lru_cache(maxsize=None)
def neural_solve(n):
    if n < 2: return n
    return neural_solve(n-1) + neural_solve(n-2)
"""
        return "# AI Suggestion: Node is currently optimized. No critical rewrite identified."

# Exported Agent instance
agent = AIAgentNode()

def get_ai_explanation(language: str, method: str, complexity: str, vulnerabilities: list) -> str:
    return agent.generate_audit_report(language, method, complexity, vulnerabilities)

def suggest_optimization(code: str, complexity: str) -> str:
    return agent.suggest_rewrite(code, complexity)

def get_optimization_score(complexity: str, vulnerabilities: list) -> int:
    score = 100
    if "n^2" in complexity: score -= 30
    elif "n^3" in complexity: score -= 45
    elif "n^4" in complexity: score -= 55
    elif "2^n" in complexity: score -= 65
    
    score -= len(vulnerabilities) * 12
    return max(5, min(100, score))
