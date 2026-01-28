import { createOrUpdateLead } from "./lead.service.js";
import Lead from "./lead.model.js";
import { sendMessageToLead } from "../whatsapp/whatsapp.service.js";


export const getLeads = async (req, res, next) => {
  try {
    const leads = await Lead.find({
  user: req.user.id,
})
  .populate("source", "name")
  .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: leads,
    });
  } catch (error) {
    next(error);
  }
};

export const createLead = async (req, res, next) => {
  try {
    const { lead, isNew } = await createOrUpdateLead(req.body);

    res.status(isNew ? 201 : 200).json({
      success: true,
      isNew,
      lead,
    });
  } catch (error) {
    next(error);
  }
};

export const updateLeadStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    const lead = await Lead.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      { status },
      { new: true }
    );

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    res.status(200).json({
      success: true,
      data: lead,
    });
  } catch (error) {
    next(error);
  }
};

export const sendLeadWhatsApp = async (req, res, next) => {
  try {
    // 1. Find the lead that belongs to this user
    const lead = await Lead.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    // 2. Safety check
    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    // 3. Message template (simple for now)
    const message = `Hi ${lead.name || "there"}, thanks for your interest. Our team will contact you shortly.`;

    // 4. Send WhatsApp
    await sendMessageToLead(lead, message);

    // 5. Respond success
    res.status(200).json({
      success: true,
      message: "WhatsApp message sent",
    });
  } catch (error) {
    next(error);
  }
};