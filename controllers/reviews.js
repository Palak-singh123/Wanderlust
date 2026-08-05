const Listing = require("../models/listing");
const Review = require("../models/review");
module.exports.createReview  = (async(req,res) => {    
   console.log(req.body);
    console.log("REVIEW:", req.body.review);
  console.log("USER:", req.user);

   let listing = await Listing.findById(req.params.id);
   let newReview = new Review(req.body.review);
   newReview.author = req.user._id;
   listing.reviews.push(newReview);
   await newReview.save();
   await listing.save();
      req.flash("success","new review added successfuly!")
   res.redirect(`/listings/${listing._id}`)
}) 

module.exports.destroyReview = async(req,res)=>{
  let {id,reviewId} = req.params;
  await Listing.findByIdAndUpdate(id,{$pull: {reviews : reviewId}});
  await Review.findByIdAndDelete(reviewId);
     req.flash("success","review deleted successfuly!")

  res.redirect(`/listings/${id}`)
}