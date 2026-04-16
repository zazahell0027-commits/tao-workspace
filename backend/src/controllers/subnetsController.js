const { getSubnets } = require("../services/taostats");
async function listSubnets(req, res, next) {
  try { res.json(await getSubnets()); } catch (error) { next(error); }
}
module.exports = { listSubnets };
