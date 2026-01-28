import Lead from "./lead.model.js";
import { getOrCreateSource } from "../leadSources/source.service.js";
import { normalizePhone } from "../leadSources/source.utils.js";

export const createOrUpdateLead = async ({
  name,
  phone,
  email,
  sourceName,
  metadata = {},
}) => {
  const cleanPhone = normalizePhone(phone);

  if (!cleanPhone) {
    throw new Error("Valid phone number is required");
  }

  const source = await getOrCreateSource(sourceName);

  let lead = await Lead.findOne({ phone: cleanPhone });

  if (lead) {
    // Update existing lead
    lead.name = name || lead.name;
    lead.email = email || lead.email;
    lead.metadata = { ...lead.metadata, ...metadata };
    await lead.save();
    return { lead, isNew: false };
  }

  // Create new lead
  lead = await Lead.create({
    name,
    phone: cleanPhone,
    email,
    source: source._id,
    metadata,
  });

  return { lead, isNew: true };
};
