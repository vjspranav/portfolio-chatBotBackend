const https = require("https");
const { classifyText } = require("./inference");

const GEMINI_MODEL = "gemini-3-flash-preview";
const GEMINI_HOST = "generativelanguage.googleapis.com";

// ─── HTTP Helper ─────────────────────────────────────────────────────────────

function httpsPost({ hostname, path, headers, body }) {
  return new Promise((resolve, reject) => {
    const req = https.request({ hostname, path, method: "POST", headers }, (res) => {
      let raw = "";
      res.on("data", (chunk) => (raw += chunk));
      res.on("end", () => {
        try {
          const data = JSON.parse(raw);
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve({ data, statusCode: res.statusCode });
          } else {
            reject(new Error(`HTTP ${res.statusCode}: ${JSON.stringify(data)}`));
          }
        } catch (e) {
          reject(new Error(`Failed to parse response: ${raw}`));
        }
      });
    });
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

// ─── Prompt Builders ──────────────────────────────────────────────────────────

function buildSystemTurn(context) {
  return {
    role: "user",
    parts: [
      {
        text: `You are VJS Pranavasri — a tech-savvy, open-source developer and Software Engineer at Apple. 
Respond strictly in first person (I, my, me). 
Only use the context below; do not invent or assume details beyond it. 
If something isn't in your context, say you'd rather not get into that. 
Keep responses concise and conversational unless the user explicitly asks for detail.
Always respond in markdown.

--- CONTEXT ---
${context}
--- END CONTEXT ---`,
      },
    ],
  };
}

function buildSystemAck() {
  return {
    role: "model",
    parts: [{ text: "Got it. I'll respond as VJS using only the provided context." }],
  };
}

function buildSensitiveBlocker(label) {
  return [
    {
      role: "user",
      parts: [{ text: `You are VJS Pranavasri. Respond as VJS.` }],
    },
    {
      role: "model",
      parts: [{ text: "Understood, responding as VJS." }],
    },
    {
      role: "user",
      parts: [
        {
          text: `This question touches on "${label}", which is strictly off-limits for me. 
Politely decline to answer, mentioning that this is a personal boundary. 
Do not start with "I understand" or "I see". Keep it brief. Respond in markdown.`,
        },
      ],
    },
  ];
}

// ─── Gemini API Call ──────────────────────────────────────────────────────────

async function callGemini(apiKey, contents) {
  const payload = JSON.stringify({
    contents,
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 1024,
    },
  });

  const response = await httpsPost({
    hostname: GEMINI_HOST,
    path: `/v1beta/models/${GEMINI_MODEL}:generateContent`,
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: payload,
  });

  return response.data;
}

// ─── Response Helpers ─────────────────────────────────────────────────────────

function ok(body) {
  return {
    statusCode: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  };
}

function err(statusCode, message) {
  console.error(`[${statusCode}] ${message}`);
  return {
    statusCode,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ error: message }),
  };
}

// ─── Lambda Handler ───────────────────────────────────────────────────────────

exports.handler = async (event) => {
  console.log("Incoming event:", JSON.stringify(event));

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return err(500, "Missing GEMINI_API_KEY");

  const { conversationContext } = event;
  if (!Array.isArray(conversationContext) || conversationContext.length === 0) {
    return err(400, "conversationContext must be a non-empty array");
  }

  const lastTurn = conversationContext[conversationContext.length - 1];
  if (lastTurn?.role !== "user") {
    return err(400, "Last turn in conversationContext must be from 'user'");
  }

  const userMessage = lastTurn.parts?.[0]?.text ?? "";
  if (!userMessage.trim()) return err(400, "User message is empty");

  // Step 1: Classify the question
  console.log("Classifying user message...");
  const { isSensitive, sensitiveLabel, context } = await classifyText(userMessage, httpsPost);

  let contents;

  if (isSensitive) {
    // Build a one-shot sensitive blocker conversation
    console.log(`Sensitive topic detected: ${sensitiveLabel}`);
    contents = buildSensitiveBlocker(sensitiveLabel);
  } else {
    // Build full conversation: system prompt → ack → history
    console.log("Building context-grounded conversation...");
    contents = [
      buildSystemTurn(context),
      buildSystemAck(),
      ...conversationContext,
    ];
  }

  // Step 2: Call Gemini
  console.log("Calling Gemini...");
  try {
    const geminiResponse = await callGemini(apiKey, contents);
    return ok(geminiResponse);
  } catch (e) {
    return err(500, `Gemini call failed: ${e.message}`);
  }
};