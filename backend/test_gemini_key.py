import requests
import os

API_KEY = "AIzaSyCUvRA1JX-P9NNVe9V44M-zkuNwHkxKq6M"
# grok.js uses: https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent
URL = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={API_KEY}"

# Trying a known stable model name if flash fails, or just re-checking exact name.
# The error said "models/gemini-1.5-flash is not found". 
# Let's try 'gemini-pro' which is standard, or 'gemini-1.5-pro'
# Or 'gemini-1.5-flash-latest'

# Let's try the one exactly from grok.js which user said was working before quota error
URL_GROK = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key={API_KEY}"

payload = {
    "contents": [{
        "parts": [{"text": "Hello, are you working?"}]
    }]
}

headers = {"Content-Type": "application/json"}

try:
    print(f"Testing API Key with model: gemini-flash-latest")
    response = requests.post(URL_GROK, json=payload, headers=headers)
    
    print(f"Status Code: {response.status_code}")
    if response.status_code == 200:
        print("Success! API Key is valid and working.")
        print("Response:", response.json()['candidates'][0]['content']['parts'][0]['text'])
    elif response.status_code == 429:
        print("Quota Exceeded (429). The key is valid but has hit the rate limit.")
    else:
        print(f"Error: {response.text}")
        
except Exception as e:
    print(f"Script Error: {e}")
