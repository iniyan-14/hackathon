import re

def scan_security_vulnerabilities(code: str) -> list:
    """Detects high-risk vulnerability signatures in source nodes."""
    vulns = []
    
    # 1. Check for eval()
    if "eval(" in code:
        vulns.append("CRITICAL: DetectNode found 'eval()' code injection risk.")
        
    # 2. Hardcoded passwords/secrets (Regex)
    secret_patterns = [
        r"(?i)(password|passwd|api[_-]?key|secret|token)\s*[:=]\s*['\"][0-9a-zA-Z\-_]{16,}['\"]",
        r"(?i)GITHUB_[A-Z_]*TOKEN",
        r"(?i)AWS_[A-Z_]*(KEY|SECRET|TOKEN)"
    ]
    for pattern in secret_patterns:
        match = re.search(pattern, code)
        if match:
            # Mask the first capture group for privacy if possible, otherwise list finding
            vulns.append(f"HIGH: Potential hardcoded neural secret or API key found: '{match.group(1)}'")
            
    # 3. Unsafe imports
    if "pickle.load" in code:
        vulns.append("MEDIUM: Unsafe deserialization node using 'pickle.load' identified.")
    
    if "subprocess.run" in code and "shell=True" in code:
        vulns.append("HIGH: Potentially unsafe 'subprocess.run' with 'shell=True' found. Code injection path.")
        
    # Heuristic for Severity
    return vulns
