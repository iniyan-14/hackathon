import re

def detect_language(code: str, repo_url: str = None) -> str:
    """Detect language based on extension or content heuristics."""
    if repo_url:
        ext = repo_url.split('.')[-1].lower()
        mapping = {
            'py': 'Python',
            'js': 'JavaScript',
            'ts': 'TypeScript',
            'cpp': 'C++',
            'java': 'Java',
            'go': 'Go'
        }
        if ext in mapping:
            return mapping[ext]

    # Heuristics
    if re.search(r'\bdef\s+\w+\(.*\):', code):
        return "Python"
    if re.search(r'\bfunction\s+\w+\(.*\)', code) or '=>' in code:
        return "JavaScript/TypeScript"
    if '#include' in code and 'int main' in code:
        return "C++"
    if 'public class' in code and 'static void main' in code:
        return "Java"
    
    return "Python" # Default
