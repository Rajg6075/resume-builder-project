"""API Test Script for Resume Builder Backend"""
import requests
import json

BASE_URL = "http://localhost:8000"

# Test data
test_user = {
    "name": "Test User",
    "email": "test_api@example.com",
    "password": "testpass123"
}

test_resume = {
    "title": "Test Resume",
    "data": {
        "personalInfo": {
            "name": "John Doe",
            "email": "john@example.com",
            "phone": "1234567890",
            "location": "NYC",
            "linkedin": "linkedin.com/in/john",
            "portfolio": "johndoe.com"
        },
        "summary": "Experienced developer with 5+ years in web development",
        "experience": [
            {
                "company": "Tech Corp",
                "role": "Senior Developer",
                "startDate": "2020-01",
                "endDate": "Present",
                "description": "Led team of 5 developers"
            }
        ],
        "education": [
            {
                "school": "MIT",
                "degree": "BS Computer Science",
                "field": "CS",
                "graduationYear": "2019"
            }
        ],
        "skills": "JavaScript, React, Python, FastAPI"
    }
}

class APITester:
    def __init__(self):
        self.token = None
        self.user_id = None
        self.resume_id = None
        self.results = []

    def log(self, test_name, success, message=""):
        status = "✓ PASS" if success else "✗ FAIL"
        print(f"{status}: {test_name}")
        if message:
            print(f"  → {message}")
        self.results.append((test_name, success, message))
        return success

    def test_health(self):
        try:
            r = requests.get(f"{BASE_URL}/health", timeout=5)
            return self.log("Health Check", r.status_code == 200, f"Status: {r.status_code}")
        except Exception as e:
            return self.log("Health Check", False, str(e))

    def test_register(self):
        try:
            r = requests.post(f"{BASE_URL}/auth/register", json=test_user, timeout=5)
            if r.status_code == 400 and "already registered" in r.text:
                return self.log("Register", True, "User already exists (expected)")
            return self.log("Register", r.status_code == 200, f"Status: {r.status_code}")
        except Exception as e:
            return self.log("Register", False, str(e))

    def test_login(self):
        try:
            login_data = {"username": test_user["email"], "password": test_user["password"]}
            r = requests.post(f"{BASE_URL}/auth/login", data=login_data, timeout=5)
            if r.status_code == 200:
                data = r.json()
                self.token = data.get("access_token")
                self.user_id = data.get("user", {}).get("id")
                return self.log("Login", True, f"Got token for user {self.user_id}")
            return self.log("Login", False, f"Status: {r.status_code}, {r.text[:100]}")
        except Exception as e:
            return self.log("Login", False, str(e))

    def test_get_me(self):
        if not self.token:
            return self.log("Get Me", False, "No token available")
        try:
            r = requests.get(f"{BASE_URL}/auth/me", headers={"Authorization": f"Bearer {self.token}"}, timeout=5)
            return self.log("Get Me", r.status_code == 200, f"Status: {r.status_code}")
        except Exception as e:
            return self.log("Get Me", False, str(e))

    def test_create_resume(self):
        if not self.token:
            return self.log("Create Resume", False, "No token available")
        try:
            r = requests.post(
                f"{BASE_URL}/resumes",
                json=test_resume,
                headers={"Authorization": f"Bearer {self.token}"},
                timeout=5
            )
            if r.status_code == 200:
                data = r.json()
                self.resume_id = data.get("id")
                return self.log("Create Resume", True, f"Created resume ID: {self.resume_id}")
            return self.log("Create Resume", False, f"Status: {r.status_code}, {r.text[:200]}")
        except Exception as e:
            return self.log("Create Resume", False, str(e))

    def test_list_resumes(self):
        if not self.token:
            return self.log("List Resumes", False, "No token available")
        try:
            r = requests.get(f"{BASE_URL}/resumes", headers={"Authorization": f"Bearer {self.token}"}, timeout=5)
            return self.log("List Resumes", r.status_code == 200, f"Found {len(r.json())} resumes")
        except Exception as e:
            return self.log("List Resumes", False, str(e))

    def test_get_resume(self):
        if not self.token or not self.resume_id:
            return self.log("Get Resume", False, "No token or resume ID")
        try:
            r = requests.get(
                f"{BASE_URL}/resumes/{self.resume_id}",
                headers={"Authorization": f"Bearer {self.token}"},
                timeout=5
            )
            return self.log("Get Resume", r.status_code == 200, f"Status: {r.status_code}")
        except Exception as e:
            return self.log("Get Resume", False, str(e))

    def test_ats_score(self):
        try:
            r = requests.post(f"{BASE_URL}/resumes/ats-score", json={"data": test_resume["data"]}, timeout=5)
            if r.status_code == 200:
                data = r.json()
                return self.log("ATS Score", True, f"Score: {data.get('score')}")
            return self.log("ATS Score", False, f"Status: {r.status_code}")
        except Exception as e:
            return self.log("ATS Score", False, str(e))

    def test_ai_summary(self):
        try:
            payload = {
                "personalInfo": test_resume["data"]["personalInfo"],
                "experience": test_resume["data"]["experience"],
                "skills": test_resume["data"]["skills"]
            }
            r = requests.post(f"{BASE_URL}/ai/generate-summary", json=payload, timeout=5)
            return self.log("AI Summary", r.status_code == 200, f"Status: {r.status_code}")
        except Exception as e:
            return self.log("AI Summary", False, str(e))

    def test_export_pdf(self):
        if not self.token:
            return self.log("Export PDF", False, "No token available")
        try:
            payload = {
                "data": test_resume["data"],
                "templateId": "modern"
            }
            r = requests.post(
                f"{BASE_URL}/resumes/export-pdf",
                json=payload,
                headers={"Authorization": f"Bearer {self.token}"},
                timeout=5
            )
            return self.log("Export PDF", r.status_code == 200, f"Content-Type: {r.headers.get('content-type', 'unknown')}")
        except Exception as e:
            return self.log("Export PDF", False, str(e))

    def test_dashboard_stats(self):
        if not self.token:
            return self.log("Dashboard Stats", False, "No token available")
        try:
            r = requests.get(f"{BASE_URL}/dashboard/stats", headers={"Authorization": f"Bearer {self.token}"}, timeout=5)
            return self.log("Dashboard Stats", r.status_code == 200, f"Status: {r.status_code}")
        except Exception as e:
            return self.log("Dashboard Stats", False, str(e))

    def test_get_templates(self):
        if not self.token:
            return self.log("Get Templates", False, "No token available")
        try:
            r = requests.get(f"{BASE_URL}/templates", headers={"Authorization": f"Bearer {self.token}"}, timeout=5)
            if r.status_code == 200:
                data = r.json()
                count = len(data.get("templates", []))
                return self.log("Get Templates", True, f"Found {count} templates")
            return self.log("Get Templates", False, f"Status: {r.status_code}")
        except Exception as e:
            return self.log("Get Templates", False, str(e))

    def run_all(self):
        print("=" * 60)
        print("RESUME BUILDER API TEST SUITE")
        print("=" * 60)
        print()

        self.test_health()
        self.test_register()
        self.test_login()
        self.test_get_me()
        self.test_create_resume()
        self.test_list_resumes()
        self.test_get_resume()
        self.test_ats_score()
        self.test_ai_summary()
        self.test_export_pdf()
        self.test_dashboard_stats()
        self.test_get_templates()

        print()
        print("=" * 60)
        passed = sum(1 for _, success, _ in self.results if success)
        total = len(self.results)
        print(f"RESULTS: {passed}/{total} tests passed")
        print("=" * 60)

        if passed < total:
            print("\nFailed tests:")
            for name, success, msg in self.results:
                if not success:
                    print(f"  - {name}: {msg}")

if __name__ == "__main__":
    tester = APITester()
    tester.run_all()
