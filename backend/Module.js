import mongoose from "mongoose";

const DataSchema = new mongoose.Schema({
    title:{
        type:String,
        require:true
    },
    description:{
        type:String,
        require:true
    },
  
},{timestamps:true});

export const Data = mongoose.model("Data", DataSchema);