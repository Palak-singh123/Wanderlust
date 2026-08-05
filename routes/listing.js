const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrappAsync.js");
const {listingSchema} = require("../schema.js")
const {isLoggedIn,isOwner,validateListing} = require("../middleware.js");
const Listing = require("../models/listing.js");
const ListingController = require("../controllers/listings.js");
const multer  = require('multer');
const {storage} = require("../CloudConfig.js");
const upload = multer({ storage });


router
  .route("/")
  .get(wrapAsync(ListingController.index))
  .post(isLoggedIn,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(ListingController.createListing)
);

// new route
router.get("/new",isLoggedIn,ListingController.renderNewForm)

// show route
router.get("/:id",wrapAsync(ListingController.showListing ));

// edit route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(ListingController.renderEditForm));

router
  .route("/:id")
  .put(isLoggedIn,
  isOwner,
  upload.single("listing[image]"),
  validateListing,
  wrapAsync(ListingController.UpdateListing)
  )
  .delete(isLoggedIn,
    isOwner, 
    wrapAsync(ListingController.DeleteListing)
  );

module.exports = router;