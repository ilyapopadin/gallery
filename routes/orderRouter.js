const express = require("express");
const GalleryItem = require("../models/GalleryItem");

const router = express.Router();

function ensureLogin(req, res, next) {
  if (req.session && req.session.user) return next();
  return res.redirect("/login");
}

// Show order page for a chosen image
router.get("/order/:filename", ensureLogin, async (req, res) => {
  const filename = String(req.params.filename);

  const item = await GalleryItem.findOne({ filename }).lean();
  if (!item) return res.status(404).send("Item not found");

  // cannot order sold images
  if (item.status !== "A") return res.redirect("/");

  res.render("order", {
    title: "Order",
    heading: "Order & Purchase",
    username: req.session.user,
    item
  });
});

// BUY -> mark Sold and return to Gallery with default image
router.post("/order/buy", ensureLogin, async (req, res) => {
  const filename = String(req.body.filename || "");

  await GalleryItem.updateOne(
    { filename, status: "A" },
    { $set: { status: "S" } }
  );

  return res.send(`<script>
    alert("SOLD");
    window.location.href="/";
  </script>`);
});

// CANCEL -> return to Gallery showing the same image again
router.post("/order/cancel", ensureLogin, async (req, res) => {
  const filename = String(req.body.filename || "");

  return res.send(`<script>
    alert("MAYBE NEXT TIME");
    window.location.href="/?selected=${encodeURIComponent(filename)}";
  </script>`);
});

module.exports = router;