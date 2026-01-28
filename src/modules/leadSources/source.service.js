import LeadSource from "./source.model.js";

export const getOrCreateSource = async (name, description = "") => {
  let source = await LeadSource.findOne({ name });

  if (!source) {
    source = await LeadSource.create({
      name,
      description,
    });
  }

  return source;
};
