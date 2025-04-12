export async function handler(event) {
    const body = JSON.parse(event.body);
  
    try {
      const response = await fetch("http://localhost:11434/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });
  
      return {
        statusCode: 200,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
        body: await response.text(), // Return full stream
      };
    } catch (err) {
      return {
        statusCode: 500,
        body: JSON.stringify({
          error: "Ollama server error",
          details: err.message,
        }),
      };
    }
  }
  