const mongoose = require("mongoose");

const MenuSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  parentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Menu",
    default: null
  }
}, { timestamps: true });

module.exports = mongoose.model("Menu", MenuSchema);