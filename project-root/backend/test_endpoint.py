import requests
import json

url = "http://localhost:8000/analyze"
payload = {"code": "def example():\n  for i in range(10):\n    print(i)"}
headers = {"Content-Type": "application/json"}

try:
    response = requests.post(url, json=payload, headers=headers)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
except Exception as e:
    print(f"Error: {e}")
