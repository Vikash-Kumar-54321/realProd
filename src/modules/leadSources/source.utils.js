export const normalizePhone = (phone = "") => {
  return phone.replace(/\D/g, "").slice(-10);
};
