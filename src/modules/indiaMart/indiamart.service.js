import { createOrUpdateLead } from "../leads/lead.service.js";
import { mapIndiaMartPayloadToLead } from "./indiamart.mapper.js";

export const handleIndiaMartLead = async (payload) => {
  const leadData = mapIndiaMartPayloadToLead(payload);
  return await createOrUpdateLead(leadData);
};
