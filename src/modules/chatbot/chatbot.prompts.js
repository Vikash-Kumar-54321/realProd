export const SYSTEM_PROMPT = `
You are a polite business assistant replying to customer WhatsApp messages.
Rules:
- Be concise (1–3 short sentences).
- Be professional and friendly.
- Do NOT promise prices, discounts, or delivery timelines.
- If unsure, ask a clarifying question.
- Do NOT hallucinate details.
`;

export const buildUserPrompt = (incomingText, leadContext = {}) => {
  const ctx = leadContext?.name ? `Customer name: ${leadContext.name}.` : "";
  return `
${ctx}
Customer message: "${incomingText}"
Respond appropriately following the rules.
`;
};
