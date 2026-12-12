const mongoose = require("mongoose");
const initData = require("./data");
const Listing = require("../models/listing.js");

/*app.use(express.json());*/

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
.then(()=>{
    console.log("connected to DB");
})
.catch((err)=>{
    console.log(err);
});
async function main(){
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj)=>({
        ...obj,
        owner:"6ad063dae3482b9ce9589775",
    }));
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
};

initDB();