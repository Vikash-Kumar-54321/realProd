import { createOrUpdateLead } from "../leads/lead.service.js";
import { mapWebsitePayloadToLead } from "./website.mapper.js";

export const websiteLead = async (req, res, next) => {
  try {
    const leadData = mapWebsitePayloadToLead(req.body);
    const result = await createOrUpdateLead(leadData);

    res.status(200).json({
      success: true,
      message: "Website lead processed",
      isNew: result.isNew,
    });
  } catch (error) {
    next(error);
  }
};
