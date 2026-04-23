const express = require("express");
const router = express.Router({ mergeParams: true });

const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/ExpressError.js");

const { reviewSchema } = require("../schema.js");

// zod validation
const validateReview = (req, res, next) => {
  const result = reviewSchema.safeParse(req.body.review);

  if (!result.success) {
    const errMsg = result.error.issues.map((el) => el.message).join(", ");

    return res.status(400).send(errMsg);
  }

  next();
};

// Review Post Routes
router.post(
  "/",
  validateReview,
  wrapAsync(async (req, res) => {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);

    listing.reviews.push(newReview);
    await newReview.save();
    await listing.save();
    // res.send("new review saved");
    res.redirect(`/listings/${listing.id}`);
  }),
);

// Delete Review Route
router.delete(
  "/:reviewId",
  wrapAsync(async (req, res) => {
    let { id, reviewId } = req.params;
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    await Review.findByIdAndDelete(reviewId);
    res.redirect(`/listings/${id}`);
  }),
);

module.exports = router;
