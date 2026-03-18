from services.complexity_analyzer import analyze_complexity

def test_analyzer():
    tests = [
        ("O(n) - Single Loop", """
def process(arr):
    for x in arr:
        print(x)
""", "O(n)"),
        ("O(n^2) - Nested Loop", """
def sort(arr):
    for i in range(len(arr)):
        for j in range(len(arr)):
            if arr[i] < arr[j]: swap(i, j)
""", "O(n^2)"),
        ("O(n^3) - Triple Nested", """
for i in range(n):
    for j in range(m):
        for k in range(p):
            print(i, j, k)
""", "O(n^3)"),
        ("O(1) - Constant", """
def add(a, b):
    return a + b
""", "O(1)"),
        ("O(2^n) - Recursion", """
def fib(n):
    if n <= 1: return n
    return fib(n-1) + fib(n-2)
""", "O(2^n)"),
        ("O(n) - DP/Memo", """
def fib(n, memo={}):
    if n in memo: return memo[n]
    if n <= 1: return n
    memo[n] = fib(n-1) + fib(n-2)
    return memo[n]
""", "O(n)")
    ]

    for name, code, expected in tests:
        res = analyze_complexity(code, "Python")
        print(f"[{name}] Expected: {expected} | Returned: {res['time_complexity']} ({res['method']})")

if __name__ == "__main__":
    test_analyzer()
