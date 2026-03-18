from git import Repo
import os
import shutil

VALID_EXTENSIONS = {'.py', '.js', '.ts', '.tsx', '.jsx', '.java', '.cpp', '.c', '.go', '.rs'}

def clone_repo(repo_url: str):
    """Clone a GitHub repository with deep extraction nodes."""
    repo_path = "temp_repo"
    if os.path.exists(repo_path):
        def onerror(func, path, exc_info):
            import stat
            if not os.access(path, os.W_OK):
                os.chmod(path, stat.S_IWUSR)
                func(path)
            else:
                pass
        shutil.rmtree(repo_path, onerror=onerror)

    Repo.clone_from(repo_url, repo_path, depth=1)
    return repo_path

def read_code_files(repo_path):
    """Traverses repository filesystem and aggregates source code nodes."""
    code_nodes = []
    for root, dirs, files in os.walk(repo_path):
        # Skip git metadata
        if ".git" in root: continue
        
        for file in files:
            ext = os.path.splitext(file)[1].lower()
            if ext in VALID_EXTENSIONS:
                file_path = os.path.join(root, file)
                try:
                    with open(file_path, "r", errors="ignore", encoding="utf-8") as f:
                        content = f.read()
                        if len(content.strip()) > 0:
                            code_nodes.append(f"// NODE: {file}\n{content}")
                except Exception:
                    continue
    
    if not code_nodes:
        return ""
        
    return "\n\n".join(code_nodes)
