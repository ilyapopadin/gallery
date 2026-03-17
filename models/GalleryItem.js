const mongoose = require("mongoose");

// IMPORTANT:
// Your Atlas collection name is "gallery" (NOT the default "galleryitems").
// So we force the collection name here.
const galleryItemSchema = new mongoose.Schema(
  {
    filename: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    status: { type: String, required: true, enum: ["A", "S"], default: "A" }
  },
  {
    versionKey: false,
    collection: "gallery"
  }
);

module.exports = mongoose.model("GalleryItem", galleryItemSchema);