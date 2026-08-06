from openai import OpenAI
from dotenv import load_dotenv
import os

load_dotenv()

api_key = os.getenv("OPENAI_API_KEY")
if not api_key:
    print("❌ Error: OPENAI_API_KEY not found in .env")
    exit(1)

print(f"Key found: {api_key[:5]}...{api_key[-3:]}")

client = OpenAI(api_key=api_key)

try:
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": "Hello, are you working?"}],
        max_tokens=10
    )
    print("✅ Success! API Key is working.")
    print("Response:", response.choices[0].message.content)
except Exception as e:
    print(f"❌ API Error: {e}")
