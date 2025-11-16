const Listing=require("../models/listing.js");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken=process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

module.exports.index=async (req, res) => {
     const allListings = await Listing.find({});
    // NOTE: Changed app.ejs to index.ejs (standard practice)
    res.render("listings/app.ejs", { allListings });
};

module.exports.renderNewForm=(req, res) => {
    res.render("listings/new.ejs");
};

module.exports.showListing=(async (req, res,next) => {
        let { id } = req.params;
        const listing = await Listing.findById(id)
        .populate({
        path:"reviews",
        populate:{
        path:"author"
        },
            })
        .populate("owner");
        
        if (!listing) {
            // 🛑 Set flash and redirect immediately. DO NOT throw the error.
            req.flash("error", "Listing you requested for does not exist!");
            return res.redirect("/listings"); // Use 'return' to stop further execution
        }
        
        res.render("listings/show.ejs", { listing });
    });

    module.exports.createListing=async (req, res,next) => {
        let response=await geocodingClient
        .forwardGeocode({
        query:req.body.listing.location,
        limit: 1
        })
        .send();
    
  
           let url=req.file.path;
           let filename=req.file.filename;
            // You should add server-side validation here, but for now:
            const newListing = new Listing(req.body.listing);
            newListing.owner=req.user._id;
            newListing.image={url,filename};
            newListing.geometry=response.body.features[0].geometry;
            await newListing.save();
            req.flash("success","New Listing Created!");
            res.redirect("/listings");
        };

    module.exports.editListing=async (req, res) => {
        let { id } = req.params;
        const listing = await Listing.findById(id);
        if (!listing) { // Added basic validation for missing listing
            throw new expressError(404, "Listing not found!");
        }
        let originalImageUrl=listing.image.url;
        originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");        res.render("listings/edit.ejs", { listing,originalImageUrl });
    };
    
    module.exports.updateRoute=async (req, res) => {
      
    let { id } = req.params;
    let updatedData = req.body.listing;

    
    // Use the modified updatedData object to update the listing
    let listing=await Listing.findByIdAndUpdate(id, { ...updatedData });
if(typeof req.file!=="undefined"){
    let url=req.file.path;
    let filename=req.file.filename;
    listing.image={url,filename};
    await listing.save();
}
     req.flash("success","Listing UPdated!");
    res.redirect(`/listings/${id}`); // Redirect to the show page
};

module.exports.deleteListing=async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
     req.flash("success"," Listing Deleted!");
    res.redirect("/listings");
};
