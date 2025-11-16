const express=require("express");
const router=express.Router();
const wrapAsync = require("../util/wrapAsync.js");
const Listing = require("../models/listing.js");
const{isLoggedIn,isOwner,validateListing}=require("../middleware.js");
const listingController=require("../controllers/listing.js");
const multer=require("multer");
const {storage}=require("../cloudConfig.js");
const upload=multer({storage});
//--------------------------- LISTING ROUTES ---------------------------
router
.route("/")
.get( wrapAsync(listingController.index))
.post(isLoggedIn,
    upload.single("image"),
      validateListing,
     wrapAsync(
    listingController.createListing
));

// NEW Route (Must be before :id SHOW route)
router.get("/new",isLoggedIn,listingController.renderNewForm);

router.route("/:id")
.get(isLoggedIn,
    wrapAsync(listingController.showListing)
)
.put(isLoggedIn, isOwner,
       upload.single("image"),
    validateListing,
     wrapAsync(
        listingController.updateRoute
     ))
.delete(isLoggedIn,isOwner,
     wrapAsync(
        listingController.deleteListing
));

// EDIT Route
// Apply wrapAsync for error handling
router.get("/:id/edit",isLoggedIn,isOwner,
     wrapAsync(
        listingController.editListing
     ));
module.exports=router;
