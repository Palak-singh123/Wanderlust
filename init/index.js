const mongoose = require("mongoose")
const initData = require("./data.js")
const Listing = require("../models/listing.js")

mongo_url = 'mongodb://127.0.0.1:27017/wanderlust'

main().then(() => {
  console.log("conected to db");
}).catch((err) => {
  console.log(err);
})

async function main(){
  await mongoose.connect(mongo_url);
}

const initDB = async () => {
  await Listing.deleteMany({});
  initData.data = initData.data.map((obj) => ({...obj,owner: '6a5e860f53d86fd939477b41'}))
  await Listing.insertMany(initData.data);
  console.log("data was initialised")
}

initDB();