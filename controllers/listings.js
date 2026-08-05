const Listing = require("../models/listing");
const MbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = MbxGeocoding({ accessToken: mapToken });
module.exports.index = async (req, res) => {
    const { category } = req.query;

    let allListings;

    if (category) {
        allListings = await Listing.find({ category });
    } else {
        allListings = await Listing.find({});
    }

    res.render("listings/index", { allListings, category });
};
module.exports.renderNewForm = (req,res) => {
    res.render("listings/new.ejs");
};
module.exports.showListing = async(req,res) => { 
  let {id} = req.params;
  const listing = await Listing.findById(id).populate({path:"reviews",
    populate: {
      path: "author",
    },
  }).populate("owner");
  if(!listing){
    req.flash("error","listing does not exist!")
    return res.redirect("/listings");
  }
  //  console.log(listing);
  res.render("listings/show.ejs", { listing ,mapToken: process.env.MAP_TOKEN});
}

module.exports.createListing = async (req,res,next) => {
  let response = await geocodingClient.forwardGeocode({
  query: req.body.listing.location,
  limit: 1,
})
  .send();
  let url = req.file.path;
  let filename = req.file.filename;
   const newListing = new Listing(req.body.listing);
   newListing.owner = req.user._id;
   newListing.image = { url , filename };
   newListing.geometry = response.body.features[0].geometry;
   let savedListing = await newListing.save();
   console.log(savedListing);
   req.flash("success","new listing added successfuly!")
   res.redirect("/listings");
  }
module.exports.renderEditForm = (async (req,res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
    if(!listing){
    req.flash("error","listing does not exist!")
    return res.redirect("/listings");
  }
  let originalImageURL = listing.image.url;
  originalImageURL = originalImageURL.replace("/upload","/upload/h_300,w_250");
  res.render("listings/edit.ejs", { listing , originalImageURL });
})
module.exports.UpdateListing = async (req, res) => {
    let {id} = req.params;
    let updatedListing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    if(typeof (req.file )!= "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    updatedListing.image = { url,filename};
    await updatedListing.save();
    }
     req.flash("success","new listing updated successfuly!"); 
     res.redirect(`/listings/${updatedListing._id}`);
};
module.exports.DeleteListing = async (req, res) => {
  const { id } = req.params;
  await Listing.findByIdAndDelete(id);
  req.flash("success","new listing deleted successfuly!")
  res.redirect("/listings");

};