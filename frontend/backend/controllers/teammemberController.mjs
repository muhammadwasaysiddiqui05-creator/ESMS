import TeamMember from "../models/teammember.mjs";

// ------------------ CREATE ------------------
export const createTeamMember = async (req, res) => {
  try {
    const { name, role, img } = req.body;
    const team = await TeamMember.create({ name, role, img });

    res.json({
      success: true,
      message: "Team Member Created",
      team,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ------------------ GET ALL ------------------
export const getTeamMembers = async (req, res) => {
  try {
    const team = await TeamMember.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      team,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ------------------ GET SINGLE ------------------
export const getTeamMemberById = async (req, res) => {
  try {
    const team = await TeamMember.findById(req.params.id);

    if (!team)
      return res.status(404).json({ success: false, message: "Not Found" });

    res.json({ success: true, team });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ------------------ UPDATE ------------------
export const updateTeamMember = async (req, res) => {
  try {
    const { name, role, img } = req.body;

    const team = await TeamMember.findByIdAndUpdate(
      req.params.id,
      { name, role, img },
      { new: true }
    );

    res.json({
      success: true,
      message: "Team Member Updated",
      team,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ------------------ DELETE ------------------
export const deleteTeamMember = async (req, res) => {
  try {
    await TeamMember.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Team Member Deleted",
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
