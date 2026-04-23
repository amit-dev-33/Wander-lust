const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const Listing = require("../models/listing");
const ExpressError = require("../utils/ExpressError.js");

// (1) Index Route : Showing All Listings
router.get(
  "/",
  wrapAsync(async (req, res) => {
    const allListings = await Listing.find({});
    // console.log(allListings);
    res.render("listings/index.ejs", { allListings });
  }),
);

//  (3) New Route
router.get("/new", (req, res) => {
  res.render("listings/new.ejs");
});

//  (4) Create New List
router.post(
  "/",
  wrapAsync(async (req, res, next) => {
    const { title, description, price, country, location } = req.body;
    // console.log(title, description, price, country, location);
    if (!title || !description || !price || !country || !location) {
      throw new ExpressError(400, "Send  valid data for listing");
    }
    const newListings = new Listing({
      title: title,
      description: description,
      price: price,
      country: country,
      location: location,
    });
    await newListings.save();
    req.flash("success", "New Listing Created!");
    res.redirect("/listings");
  }),
);

// (2) Show Route : Showing Single Listings
router.get(
  "/:id",
  wrapAsync(async (req, res) => {
    let id = req.params.id;
    const listings = await Listing.findById(id).populate("reviews");
    // console.log(listings);
    res.render("listings/show.ejs", { listings });
  }),
);

//  (5) Edit Route
router.get(
  "/:id/edit",
  wrapAsync(async (req, res) => {
    let id = req.params.id;
    const listings = await Listing.findById(id);
    // console.log("find by id", listings);
    res.render("listings/edit.ejs", { listings });
  }),
);

//  (6) Update Route
router.put(
  "/:id",
  wrapAsync(async (req, res) => {
    let id = req.params.id;
    const { title, image, description, price, country, location } = req.body;
    if (!title || !description || !price || !country || !location) {
      throw new ExpressError(400, "Send  valid data for listing");
    }
    await Listing.findByIdAndUpdate(id, {
      title: title,
      image: {
        url: image,
        filename: "listingimage",
      },
      description: description,
      price: price,
      country: country,
      location: location,
    });
    // res.redirect("/listings");
    res.redirect(`/listings/${id}`);
  }),
);

// (7) Delete
router.delete(
  "/:id",
  wrapAsync(async (req, res) => {
    const id = req.params.id;
    const deletedlisting = await Listing.findByIdAndDelete(id);
    // console.log(deletedlisting);
    res.redirect("/listings");
  }),
);

module.exports = router;
