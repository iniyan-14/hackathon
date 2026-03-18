import subprocess
import time
import os
import tempfile

def execute_code_safely(code: str, language: str = "python") -> dict:
    """Safe code execution node in a transient sandbox environment."""
    
    if language.lower() != "python":
        return {
            "output": f"Execution for {language} not supported in current sandbox node.",
            "execution_time": "0s",
            "success": False
        }

    # High-precision time counter
    start_time = time.perf_counter()
    
    with tempfile.NamedTemporaryFile(suffix=".py", delete=False, mode='w') as tmp:
        tmp.write(code)
        tmp_path = tmp.name

    try:
        # Subprocess execution with resource constraints (timeout)
        result = subprocess.run(
            ["python", tmp_path],
            capture_output=True,
            text=True,
            timeout=2.0 # Fixed 2s safety threshold
        )
        
        end_time = time.perf_counter()
        execution_duration = round(end_time - start_time, 4)
        
        return {
            "output": result.stdout if result.returncode == 0 else result.stderr,
            "execution_time": f"{execution_duration}s",
            "success": result.returncode == 0
        }
        
    except subprocess.TimeoutExpired:
        return {
            "output": "Execution Timeout: Code node exceeded 2.0s safety threshold.",
            "execution_time": "2.0s",
            "success": False
        }
    except Exception as e:
        return {
            "output": f"Sandbox Error: {str(e)}",
            "execution_time": "0s",
            "success": False
        }
    finally:
        if os.path.exists(tmp_path):
            os.remove(tmp_path)
