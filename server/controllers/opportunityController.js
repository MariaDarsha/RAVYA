const Opportunity = require('../models/Opportunity');
const Submission = require('../models/Submission');

exports.submitProduct = async (req, res) => {
  try {
    const { productName, pitch, link } = req.body;
    const submission = await Submission.create({
      opportunity: req.params.id,
      user: req.user.id,
      productName,
      pitch,
      link
    });
    res.status(201).json(submission);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getOpportunities = async (req, res) => {
  try {
    const opportunities = await Opportunity.find();
    res.json(opportunities);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createOpportunity = async (req, res) => {
  try {
    const opportunity = await Opportunity.create(req.body);
    res.status(201).json(opportunity);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteOpportunity = async (req, res) => {
  try {
    await Opportunity.findByIdAndDelete(req.params.id);
    res.json({ message: 'Opportunity deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
