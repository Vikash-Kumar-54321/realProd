export const mapWebsitePayloadToLead = (payload) => {
  return {
    name: payload.name,
    phone: payload.phone,
    email: payload.email,
    sourceName: "website",
    metadata: payload,
  };
};
