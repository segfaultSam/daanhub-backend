const Donation = require("../models/Donation");

exports.createDonation = async (req, res) => {
  try {
    const { ngoId, amount, message } = req.body;

    if (!ngoId || !amount) {
      return res.status(400).json({ message: "ngoId and amount are required" });
    }

    const donation = await Donation.create({
      donor: req.user.id,
      ngo: ngoId,
      amount,
      message,
    });

    res.status(201).json({
      message: "Donation created successfully",
      donation,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ donor: req.user.id })
      .populate("ngo", "name email");

    res.json(donations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllDonations = async (req, res) => {
  try {
    const donations = await Donation.find()
      .populate("donor", "name email")
      .populate("ngo", "name email");

    res.json(donations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateDonationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const donationId = req.params.id;

    const donation = await Donation.findById(donationId);

    if (!donation) {
      return res.status(404).json({ message: "Donation not found" });
    }

    // NGO can update only donations assigned to them
    if (donation.ngo.toString() !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    donation.status = status;
    await donation.save();

    res.json({
      message: "Donation status updated",
      donation,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

