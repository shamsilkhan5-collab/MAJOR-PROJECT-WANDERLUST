const express =  require("express");
const router = express.Router();
const wrapAsync = require("../models/utils/wrapasync.js");
const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer = require('multer');
const {storage } = require("../cloudConfig.js")
const upload = multer({storage});

// middleware for listingschema using joi



// USE OF ROUTER.ROUTES (for index and  create route handling error by middleware and try catch)

router
.route("/")
.get( wrapAsync(listingController.index))
.post( isLoggedIn,
  
 upload.single("listing[image]"),
  validateListing,
  wrapAsync(listingController.createListings)
  );


// new route
 router.get("/new",isLoggedIn, listingController.renderNewForm);

// for show route , update route and delete route
    router.route("/:id")
    .get(wrapAsync( listingController.showListing))
    .put(validateListing,
     isOwner,
     upload.single("listing[image]"),
     wrapAsync(listingController.updateListing))
     .delete(isLoggedIn,isOwner, wrapAsync(listingController.destroyListings));

//edit route
  router.get("/:id/edit", isLoggedIn,isOwner, wrapAsync(listingController.renderEditForm));
 
   module.exports = router;


  //update route
 //  app.put("/listings/:id", async (req , res)=>{
 //      let {id} = req.params;
 //     await Listing.findByIdAndUpdate(id , {...req.body.listing});
 //     res.redirect(`/listings/${id}`);
 