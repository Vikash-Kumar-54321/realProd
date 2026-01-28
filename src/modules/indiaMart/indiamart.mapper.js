export const mapIndiaMartPayloadToLead = (payload) => {
  return {
    name: payload.SENDER_NAME || payload.sender_name,
    phone: payload.SENDER_MOBILE || payload.sender_mobile,
    email: payload.SENDER_EMAIL || payload.sender_email,
    sourceName: "indiamart",
    metadata: payload,
  };
};
