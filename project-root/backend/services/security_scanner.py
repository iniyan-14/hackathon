import re

def scan_security(code: str) -> dict:
    vulns = []
    
    # 1. Look for eval()
    if "eval(" in code:
        vulns.append("Use of 'eval()' detected. This can lead to code injection vulnerabilities.")
        
    # 2. Hardcoded Secrets (Simple Regex)
    secrets_regex = [
        r"(?i)(api[_-]?key|secret|password|token)\s*[:=]\s*['\"][0-9a-zA-Z\-_]{16,}['\"]",
        r"(?i)GITHUB_[A-Z_]*TOKEN",
        r"(?i)AWS_[A-Z_]*(KEY|SECRET|TOKEN)"
    ]
    for pattern in secrets_regex:
        match = re.search(pattern, code)
        if match:
            vulns.append(f"Potential hardcoded secret or API key found: '{match.group(1)}'")
            
    # 3. Unsafe imports / dangerous functions
    if "pickle.load" in code:
        vulns.append("Unsafe deserialization using 'pickle.load' detected.")
    if "subprocess.run" in code and "shell=True" in code:
        vulns.append("Potentially unsafe 'subprocess.run' with 'shell=True' found.")
        
    # Heuristics for Severity
    severity = "low"
    if len(vulns) > 2:
        severity = "high"
    elif len(vulns) > 0:
        severity = "medium"
        
    return {
        "vulnerabilities": vulns if vulns else ["No high-risk security patterns detected in basic scan."],
        "severity": severity
    }
