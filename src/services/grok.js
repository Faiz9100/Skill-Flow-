
// Use proxy for local dev to avoid CORS if configured, or direct
const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent";

export const getGrokApiKey = () => localStorage.getItem("gemini_api_key") || process.env.REACT_APP_GEMINI_API_KEY;

export async function generateLessonContent(topic) {
  const apiKey = getGrokApiKey();
  console.log("Gemini Service: Generating content for", topic);

  if (!apiKey) {
    return {
      summary: "Please check your Gemini API Key in .env to generate real AI content. This is a placeholder summary.",
      takeaways: [
        "Configure API Key in .env",
        "Restart the page after saving.",
        "Enjoy real-time AI learning."
      ]
    };
  }

  try {
    const prompt = `
      You are an expert tutor. Provide 3 brief bullet points (key takeaways) and a 2-sentence summary for the given topic.
      Return strictly VALID JSON format in this structure: { "takeaways": ["point 1", "point 2", "point 3"], "summary": "summary text" }.
      Do not include any markdown formatting or code blocks (like \`\`\`json). Just the raw JSON string.
      
      Topic: ${topic}
    `;

    const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: prompt }]
        }]
      })
    });

    const data = await response.json();
    
    if (!response.ok) {
        console.error("Gemini API Error Details:", data);
        throw new Error(data.error?.message || `API Error: ${response.status} ${response.statusText}`);
    }

    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
        throw new Error("Invalid API response format: No candidates returned");
    }

    let contentText = data.candidates[0].content.parts[0].text;
    
    // Clean up if model adds markdown blocks
    contentText = contentText.replace(/```json/g, "").replace(/```/g, "").trim();

    try {
        return JSON.parse(contentText);
    } catch (e) {
        console.warn("Gemini JSON Parse Error, returning raw fallback", e);
        return {
            summary: contentText.slice(0, 150) + "...",
            takeaways: ["Content generated", "Check raw output", "AI response received"]
        };
    }

  } catch (error) {
    console.error("Gemini API Error:", error);
    
    // Realistic Fallback Content Dictionary
    const mockData = {
        "Introduction": {
            summary: "React is a JavaScript library for building user interfaces. It uses a component-based architecture to create reusable UI elements.",
            takeaways: [
                "React is declarative and component-based.",
                "It uses a Virtual DOM for optimal performance.",
                "Components manage their own state and compose to form complex UIs."
            ]
        },
        "Core Concepts": {
            summary: "The core concepts of React include Components, JSX, Props, and State. Understanding these is crucial for building any React application.",
            takeaways: [
                "JSX allows writing HTML-like syntax in JavaScript.",
                "Props are read-only inputs passed to components.",
                "State is mutable data managed within the component."
            ]
        },
        "Advanced Topics": {
            summary: "Advanced React involves Hooks, Context API, and Performance Optimization. These tools help manage complex logic and state across large applications.",
            takeaways: [
                "Hooks like useEffect and useContext simplify stateful logic.",
                "Context API provides a way to pass data without prop drilling.",
                "React.memo and useMemo help prevent unnecessary re-renders."
            ]
        },
        "Practical Application": {
            summary: "Putting React into practice involves building real-world apps, handling forms, routing, and API integration.",
            takeaways: [
                "Manage form state using controlled components.",
                "Use React Router for single-page application navigation.",
                "Fetch data from APIs using useEffect and async/await."
            ]
        },
        // Fallback for unknown topics
        "default": {
            summary: `Here is a summary of ${topic}: This topic is key to mastering the subject. It involves understanding core principles and applying them effectively.`,
            takeaways: [
                `Understand the fundamental principles of ${topic}`,
                `Apply best practices for ${topic} in real scenarios`,
                `Review case studies related to ${topic}`
            ]
        }
    };

    const fallback = mockData[topic] || mockData["default"];
    
    return {
      summary: `(Offline Mode) ${fallback.summary}`,
      takeaways: fallback.takeaways
    };
  }
}

export async function chatWithGrok(history) {
    const apiKey = getGrokApiKey();
    if (!apiKey) return "Please configure your Gemini API Key.";

    try {
        // Map OpenAI/Grok history to Gemini history
        // Gemini roles: 'user', 'model'
        // Grok roles: 'user', 'assistant', 'system'
        const geminiHistory = history.map(msg => {
            let role = msg.role;
            if (role === 'assistant') role = 'model';
            if (role === 'system') return null; // Skip system messages for simple mapping, or merge into first user msg
            
            return {
                role: role,
                parts: [{ text: msg.content }]
            };
        }).filter(Boolean); // Remove nulls

        // If history started with system, we might want to prepend explicit instruction to first user message?
        // For now, let's keep it simple.

        const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: geminiHistory
            })
        });

        const data = await response.json();
        
        if (!response.ok) {
            console.error("Chat Error Details:", data);
            throw new Error(data.error?.message || `API Error: ${response.status}`);
        }

        if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
             throw new Error("Invalid API response: No candidates");
        }
        
    } catch (error) {
        console.error("Chat Error:", error);
        // Friendly fallback for chatbot
        return "I'm currently experiencing high traffic (Brain Overload! 🧠). While I recharge my neurons, try asking me about 'React Basics' or 'Career Paths' later!";
    }
}

export async function generateCareerAdvice(role, currentPath) {
    const apiKey = getGrokApiKey();
    console.log("Gemini Service: Generating career advice for", role, currentPath);

    if (!apiKey) {
        return {
            "Year 1": ["Master HTML/CSS/JS", "Build 5+ Projects"],
            "Year 2": ["Learn React/Next.js", " Contribute to Open Source"],
            "Year 3": ["System Design", "Cloud (AWS/Azure)"],
            "Year 5": ["Leadership Skills", "Architect Complex Systems"]
        };
    }

    try {
        const prompt = `
            You are a senior career mentor. Provide a year-by-year skill roadmap for a "${role}" specializing in "${currentPath}" to maximize their salary growth over 5 years.
            
            Return strictly VALID JSON format where keys are "Year 1", "Year 2", "Year 3", "Year 4", "Year 5" and values are arrays of 2-3 short, specific skills or milestones.
            Example: { "Year 1": ["Skill A", "Milestone B"], ... }
            Do not include markdown.
        `;

        const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }]
            })
        });

        const data = await response.json();

        if (!response.ok) {
            console.error("Gemini Details:", data);
            throw new Error(data.error?.message || "API Error");
        }
        
        if (!data.candidates || !data.candidates[0]?.content) throw new Error("No content");

        let text = data.candidates[0].content.parts[0].text;
        text = text.replace(/```json/g, "").replace(/```/g, "").trim();

        return JSON.parse(text);

    } catch (error) {
        console.error("Career Advice Error:", error);
        
        // Realistic Fallback
        return {
            "Year 1": [`Master fundamentals of ${role}`, "Build portfolio projects"],
            "Year 2": ["Learn advanced frameworks", "Start freelancing side-gigs"],
            "Year 3": ["System Architecture", "Mentorship roles"],
            "Year 4": ["Cloud & DevOps integration", "Technical Lead skills"],
            "Year 5": ["CTO / Founder level strategy", "Industry thought leadership"]
        };
    }
}
