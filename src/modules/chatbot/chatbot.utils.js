export const shouldAIReply = ({ lastHumanReplyAt }) => {
  // If a human replied recently, AI should stay silent
  if (!lastHumanReplyAt) return true;

  const FIVE_MIN = 5 * 60 * 1000;
  return Date.now() - new Date(lastHumanReplyAt).getTime() > FIVE_MIN;
};

export const sanitizeText = (text = "") => {
  return text.trim().slice(0, 500); // hard limit for safety
};
