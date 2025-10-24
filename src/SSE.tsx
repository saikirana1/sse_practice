import React, { useState } from "react";
import { useSSE } from "react-eventsource";

function SSEComponent() {
  const [messages, setMessages] = useState([]);

  // Call useSSE at the top level
  const { close } = useSSE({
    url: "http://127.0.0.1:8000/sse",
    headers: {
      Authorization: "Bearer your-token",
      "X-API-Key": "your-api-key",
    },
    onMessage: (message) => {
      console.log("Received:", message.data);
      setMessages((prev) => [...prev, message.data]);
    },
    onError: (error) => {
      console.error("SSE Error:", error);
    },
  });

  // Optional cleanup
  React.useEffect(() => {
    return () => {
      close();
    };
  }, [close]);

  return (
    <div>
      <h2>Server-Sent Events Example</h2>
      <ul>
        {messages.map((msg, index) => (
          <li key={index}>{msg}</li>
        ))}
      </ul>
    </div>
  );
}

export default SSEComponent;
