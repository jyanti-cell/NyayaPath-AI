import Complaint from "../models/Complaint.js";

function getUserId(req) {
  return req.user?.id || req.user?._id;
}

export async function getComplaints(req, res) {
  try {
    const userId = getUserId(req);

    if (!userId) {
      return res.status(401).json({
        status: "error",
        message: "Please login again."
      });
    }

    const complaints = await Complaint.find({ userId })
      .sort({ updatedAt: -1 })
      .lean();

    return res.json({
      status: "success",
      complaints
    });
  } catch (error) {
    console.error("Get complaints error:", error);

    return res.status(500).json({
      status: "error",
      message: "Could not load complaint history."
    });
  }
}

export async function createComplaint(req, res) {
  try {
    const userId = getUserId(req);
    const { title, issue, authority, draft, language } = req.body;

    if (!userId) {
      return res.status(401).json({
        status: "error",
        message: "Please login again."
      });
    }

    if (!title?.trim() || !draft?.trim()) {
      return res.status(400).json({
        status: "error",
        message: "Complaint title and draft are required."
      });
    }

    const complaint = await Complaint.create({
      userId,
      title: title.trim(),
      issue: issue || "",
      authority: authority || "",
      draft: draft.trim(),
      language: ["en", "hi", "hinglish"].includes(language)
        ? language
        : "en"
    });

    return res.status(201).json({
      status: "success",
      message: "Complaint saved successfully.",
      complaint
    });
  } catch (error) {
    console.error("Create complaint error:", error);

    return res.status(500).json({
      status: "error",
      message: "Could not save complaint."
    });
  }
}

export async function updateComplaint(req, res) {
  try {
    const userId = getUserId(req);
    const { title, issue, authority, draft, language } = req.body;

    if (!userId) {
      return res.status(401).json({
        status: "error",
        message: "Please login again."
      });
    }

    const updates = {};

    if (typeof title === "string" && title.trim()) {
      updates.title = title.trim();
    }

    if (typeof issue === "string") updates.issue = issue;
    if (typeof authority === "string") updates.authority = authority;
    if (typeof draft === "string" && draft.trim()) {
      updates.draft = draft.trim();
    }

    if (["en", "hi", "hinglish"].includes(language)) {
      updates.language = language;
    }

    const complaint = await Complaint.findOneAndUpdate(
      {
        _id: req.params.id,
        userId
      },
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    );

    if (!complaint) {
      return res.status(404).json({
        status: "error",
        message: "Complaint not found."
      });
    }

    return res.json({
      status: "success",
      message: "Complaint updated successfully.",
      complaint
    });
  } catch (error) {
    console.error("Update complaint error:", error);

    return res.status(500).json({
      status: "error",
      message: "Could not update complaint."
    });
  }
}

export async function deleteComplaint(req, res) {
  try {
    const userId = getUserId(req);

    if (!userId) {
      return res.status(401).json({
        status: "error",
        message: "Please login again."
      });
    }

    const complaint = await Complaint.findOneAndDelete({
      _id: req.params.id,
      userId
    });

    if (!complaint) {
      return res.status(404).json({
        status: "error",
        message: "Complaint not found."
      });
    }

    return res.json({
      status: "success",
      message: "Complaint deleted successfully."
    });
  } catch (error) {
    console.error("Delete complaint error:", error);

    return res.status(500).json({
      status: "error",
      message: "Could not delete complaint."
    });
  }
}