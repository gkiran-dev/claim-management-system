const claimService = require("../services/claimService");

async function getClaims(req, res) {
  try {
    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.pageSize) || 5;
    const status = req.query.status || "";

    const result = await claimService.getAllClaims(page, pageSize, status);

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch claims" });
  }
}

async function createClaim(req, res) {
  try {
    await claimService.createClaim(req.body);
    res.status(201).json({ message: "Claim created" });
  } catch (err) {
    res.status(500).json({ message: "Failed to create claim" });
  }
}

module.exports = {
  getClaims,
  createClaim
};