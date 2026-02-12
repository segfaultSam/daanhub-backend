const Donation = require("../models/Donation");

// GET NGO Donations
exports.getNgoDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ ngo: req.user.id })
      .populate("donor", "name email")
      .populate("ngo", "name email");

    res.json(donations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// UPDATE Donation Status
exports.updateDonationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    const donation = await Donation.findById(req.params.id);

    if (!donation) {
      return res.status(404).json({ message: "Donation not found" });
    }

    // Make sure NGO owns this donation
    if (donation.ngo.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    donation.status = status;
    await donation.save();

    res.json({ message: "Donation status updated", donation });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
