const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync = require("../util/wrapAsync.js");
const expressError = require("../util/expressError.js");
const Review=require("../models/review.js");
const Listing = require("../models/listing.js");
const { isLoggedIn,isReviewAuthor,validateReview } = require("../middleware.js");

const reviewController=require("../controllers/review.js");
//post route
router.post("/",
    isLoggedIn,
    validateReview,
    wrapAsync(reviewController.createReview));

//delete route
router.delete("/:reviewId",isLoggedIn,
    isReviewAuthor,
    wrapAsync(reviewController.deleteReview)
);

module.exports = router;