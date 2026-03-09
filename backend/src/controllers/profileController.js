const profile = require("../data/profileData");

const getProfile = (req, res) => {
  res.json(profile);
};

module.exports = { getProfile };