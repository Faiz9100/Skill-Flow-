import os
import requests
import json
from datetime import datetime
from django.conf import settings

class AiCourseService:
    def __init__(self):
        self.grok_api_key = os.getenv("VITE_GROK_API_KEY") or "mock_key"
        self.grok_url = "https://api.x.ai/v1/chat/completions" # Example URL

    def generate_learning_path(self, career_goal, duration_days=30):
        """
        Generates a day-wise learning plan using Grok API (or Mock if no key).
        """
        prompt = f"""
        Create a detailed {duration_days}-day learning path for becoming a "{career_goal}".
        Return ONLY valid JSON in this format:
        
        {{
            "days": [
                {{
                    "day": 1,
                    "topic": "Topic Name",
                    "description": "Short description of what to learn.",
                    "youtube_query": "search query for youtube"
                }}
            ]
        }}
        """

        if not self.grok_api_key or self.grok_api_key == "mock_key":
            return self._get_mock_plan(career_goal, duration_days)

        try:
            headers = {
                "Authorization": f"Bearer {self.grok_api_key}",
                "Content-Type": "application/json"
            }
            data = {
                "model": "grok-beta",
                "messages": [
                    {
                        "role": "system", 
                        "content": "You are a curriculum expert. Return ONLY valid JSON."
                    },
                    {
                        "role": "user", 
                        "content": prompt
                    }
                ],
                "temperature": 0.7
            }
            
            response = requests.post(self.grok_url, headers=headers, json=data)
            response.raise_for_status()
            
            result = response.json()
            # Parse the JSON content from the response
            content_text = result['choices'][0]['message']['content']
            
            # Ensure it's valid JSON
            return json.loads(content_text)

        except Exception as e:
            print(f"Error calling Grok API: {e}")
            return self._get_mock_plan(career_goal, duration_days) # Fallback to mock on error

    def _get_mock_plan(self, career_goal, days):
        """
        Returns a high-quality mock plan for demonstration.
        """
        plan = {"days": []}
        
        if "full stack" in career_goal.lower():
            topics = [
                ("HTML5 Semantics", "Learn semantic tags and structure."),
                ("CSS Flexbox & Grid", "Master modern layouts."),
                ("JavaScript Basics", "Variables, loops, functions."),
                ("DOM Manipulation", "Interacting with the page."),
                ("React Hooks", "useState, useEffect mastery."),
                ("Node.js Intro", "Server-side JS basics."),
                ("Express Routing", "Building API endpoints."),
                ("MongoDB Schema", "Data modeling."),
                ("JWT Auth", "Securing your API."),
                ("Deployment", "Hosting on Vercel/Render.")
            ]
        else:
             topics = [("Basics", "Introduction to the field")] * 10

        for i in range(1, days + 1):
            idx = (i - 1) % len(topics)
            topic, desc = topics[idx]
            plan["days"].append({
                "day": i,
                "topic": f"{topic} (Day {i})",
                "description": desc,
                "youtube_query": f"{career_goal} {topic} tutorial"
            })
            
        return plan

    def fetch_youtube_video(self, query):
        """
        Mock search for YouTube video. Real implementation would use YouTube Data API.
        """
        # Return a generic educational video for demo purposes
        return "https://www.youtube.com/embed/dQw4w9WgXcQ" # Placeholder
