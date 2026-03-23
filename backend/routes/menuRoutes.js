const router = require("express").Router();
const Menu = require("../models/Menu");
const mongoose = require("mongoose");

router.post("/", async (req, res) => {
  try {
    const menu = new Menu(req.body);
    await menu.save();
    res.json(menu);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.get("/root/all", async (req, res) => {
  try {
    const menus = await Menu.find({ parentId: null });
    res.json(menus);
  } catch (err) {
    res.status(500).json(err);
  }
});



router.get("/:parentId", async (req, res) => {
  try {
    const parentId = new mongoose.Types.ObjectId(req.params.parentId); // ✅ use 'new'
    const menus = await Menu.find({ parentId });
    res.json(menus);
  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
});
module.exports = router;