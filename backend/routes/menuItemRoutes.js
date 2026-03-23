const router = require("express").Router();
const MenuItem = require("../models/MenuItem");

router.post("/", async (req, res) => {
  try {
    const item = new MenuItem(req.body);
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.get("/:menuId", async (req, res) => {
  try {
    const items = await MenuItem.find({ menuId: req.params.menuId });
    res.json(items);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;