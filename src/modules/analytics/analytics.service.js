import Lead from "../leads/lead.model.js";
import FollowUp from "../followups/followup.model.js";

export const getDashboardStats = async () => {
  const totalLeads = await Lead.countDocuments();

  const leadsByStatus = await Lead.aggregate([
    { $group: { _id: "$status", count: { $sum: 1 } } },
  ]);

  const leadsBySource = await Lead.aggregate([
    {
      $lookup: {
        from: "leadsources",
        localField: "source",
        foreignField: "_id",
        as: "source",
      },
    },
    { $unwind: "$source" },
    {
      $group: {
        _id: "$source.name",
        count: { $sum: 1 },
      },
    },
  ]);

  const followUpsSent = await FollowUp.countDocuments({
    status: "sent",
  });

  return {
    totalLeads,
    leadsByStatus,
    leadsBySource,
    followUpsSent,
  };
};
