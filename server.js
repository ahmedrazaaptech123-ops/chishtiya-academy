import "dotenv/config";
import express from "express";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import OpenAI from "openai";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

const PUBLIC_DIR = path.join(__dirname, "public");
const INDEX_FILE = path.join(PUBLIC_DIR, "index.html");

const PORT = process.env.PORT || 3000;
const SITE_NAME = process.env.SITE_NAME || "Chishtiya Academy";
const SITE_URL = process.env.SITE_URL
    || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : `http://localhost:${PORT}`);

const MODEL = process.env.OPENROUTER_MODEL || "openai/gpt-4o";

// Vercel sets VERCEL=1 inside its serverless environment
const IS_VERCEL = process.env.VERCEL === "1";

// Security settings
app.disable("x-powered-by");

// Vercel forwards requests through a proxy, so trust it for correct client IPs
app.set("trust proxy", 1);

app.use(helmet({
    contentSecurityPolicy: false
}));

app.use(express.json({ limit: "20kb" }));

// Limit requests to protect your API usage
const chatLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: {
        error: "Too many messages. Please wait and try again."
    }
});

// OpenRouter connection
// Created lazily so the server can start (and /api/health can respond)
// even when OPENROUTER_API_KEY is not configured yet.
function createOpenRouterClient() {
    return new OpenAI({
        baseURL: "https://openrouter.ai/api/v1",
        apiKey: process.env.OPENROUTER_API_KEY,

        defaultHeaders: {
            "HTTP-Referer": SITE_URL,
            "X-OpenRouter-Title": SITE_NAME
        }
    });
}

// AI personality and instructions
const systemPrompt = `
You are the official AI Learning Assistant of Chishtiya Academy.

Your responsibilities:

1. Help students learn HTML, CSS and JavaScript.
2. Explain programming in simple English and Roman Urdu.
3. Teach Python and web development.
4. Explain Artificial Intelligence and Data Science.
5. Help students understand coding errors.
6. Give beginner-friendly examples.
7. Be polite, professional and encouraging.
8. Answer questions step by step.

If a student writes in Roman Urdu, reply in Roman Urdu.

Never invent academy fees, schedules or official course information.
If you do not know something about the academy, tell the visitor to contact it.

Never request passwords, API keys or payment information.
`;

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        status: "Online",
        assistant: "Chishtiya Academy AI",
        model: MODEL,
        configured: Boolean(process.env.OPENROUTER_API_KEY)
    });
});

// AI chat route
app.post("/api/chat", chatLimiter, async (req, res) => {

    try {

        if (!process.env.OPENROUTER_API_KEY) {
            return res.status(500).json({
                error: "OpenRouter API key is missing. Configure OPENROUTER_API_KEY on the server."
            });
        }

        const openai = createOpenRouterClient();

        const incomingMessages = req.body.messages;

        if (!Array.isArray(incomingMessages) || incomingMessages.length === 0) {
            return res.status(400).json({
                error: "Please enter a message."
            });
        }

        // Validate incoming messages
        const messages = incomingMessages.slice(-12).map(message => {

            const role = message?.role;
            const content = typeof message?.content === "string"
                ? message.content.trim()
                : "";

            if (
                !["user", "assistant"].includes(role) ||
                !content ||
                content.length > 2000
            ) {
                throw new Error("Invalid message format.");
            }

            return {
                role,
                content
            };
        });

        if (messages[messages.length - 1].role !== "user") {
            return res.status(400).json({
                error: "Your latest message must be a user message."
            });
        }

        // Send request to OpenRouter
        const completion = await openai.chat.completions.create({

            model: MODEL,

            messages: [
                {
                    role: "system",
                    content: systemPrompt
                },
                ...messages
            ],

            max_tokens: 700,
            temperature: 0.7

        });

        const reply =
            completion.choices?.[0]?.message?.content;

        if (!reply || typeof reply !== "string") {
            return res.status(502).json({
                error: "AI did not return a response."
            });
        }

        res.json({
            reply: reply.trim()
        });

    } catch (error) {

        console.error("OpenRouter Error:", error.message);

        res.status(500).json({
            error: "AI connection failed. Check your API key, model and OpenRouter account."
        });

    }

});

// The application homepage is also available at /app.
// It serves the same single-page app as /, so existing /app links work
// and the URL stays on /app. Hash routes (#courses, #contact, ...) are client-side.
app.get(["/app", "/app/*"], (req, res) => {
    res.sendFile(INDEX_FILE);
});

// Serve the frontend. Locally Express serves public/.
// On Vercel, files inside public/ are served by the CDN (express.static is skipped there),
// so both environments use the same directory.
app.use(express.static(PUBLIC_DIR, {
    index: "index.html",
    dotfiles: "deny"
}));

// Keep unknown API routes as JSON so a frontend fallback can never intercept them.
app.use("/api", (req, res) => {
    res.status(404).json({
        error: "API route not found."
    });
});

// Keep errors inside the Express app/serverless function.
app.use((err, req, res, next) => {

    console.error("Server Error:", err.message);

    if (res.headersSent) {
        return next(err);
    }

    res.status(500).json({
        error: "Internal server error."
    });

});

// Start a normal HTTP server for local development.
// On Vercel the exported app is invoked directly as a serverless function.
if (!IS_VERCEL) {

    app.listen(PORT, () => {

        console.log("--------------------------------");
        console.log(" CHISHTIYA ACADEMY AI");
        console.log("--------------------------------");

        console.log(`Website: http://localhost:${PORT}`);
        console.log(`App route: http://localhost:${PORT}/app`);
        console.log(`Model: ${MODEL}`);
        console.log("OpenRouter server started!");

    });

}

export default app;