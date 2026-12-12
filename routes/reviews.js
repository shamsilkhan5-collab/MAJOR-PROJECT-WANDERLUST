const express =  require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../models/utils/wrapasync.js");
const ExpressError = require("../models/utils/expressError.js");
const Review = require("../models/reviews.js");
const Listing = require("../models/listing.js");
const {validateReview, isLoggedIn,isReviewAuthor} = require("../middleware.js");


const reviewController = require("../controllers/reviews.js");
// post review route

router.post("/", isLoggedIn, validateReview , wrapAsync (reviewController.createReview));

 //review delete route 
 router.delete("/:reviewId",isLoggedIn,isReviewAuthor, wrapAsync(reviewController.destroyReview));

 module.exports =  router;