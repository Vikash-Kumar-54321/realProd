import { handleIndiaMartLead } from "./indiamart.service.js";

export const indiaMartWebhook = async (req, res, next) => {
  try {
    const result = await handleIndiaMartLead(req.body);

    res.status(200).json({
      success: true,
      message: "IndiaMART lead processed",
      isNew: result.isNew,
    });
  } catch (error) {
    next(error);
  }
};
