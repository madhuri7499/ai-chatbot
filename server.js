import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

function getBotReply(message) {
  message = message.toLowerCase();

  if (message.includes("hi") || message.includes("hello")) {
    return "Hello 👋 I am your college assistant. How can I help you?";
  }

  if (message.includes("admission")) {
    return "Admissions are open! You can apply online through our college website.";
  }

  if (message.includes("courses")) {
    return "We offer BCA, MCA, B.Tech, M.Tech, and MBA programs.";
  }

  if (message.includes("fees")) {
    return "The fee structure varies by course. MCA fees are approximately ₹60,000 per year.";
  }

  if (message.includes("placement")) {
    return "Our college has excellent placements with companies like TCS, Infosys, and Wipro.";
  }

  if (message.includes("contact")) {
    return "You can contact the college office at +91-9876543210.";
  }

  return "Sorry 🤖 I didn't understand that. Please ask about admissions, courses, fees, or placements.";
}

app.post("/chat", (req, res) => {
  const userMessage = req.body.message;
  const reply = getBotReply(userMessage);
  res.json({ reply });
});

app.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000");
});
