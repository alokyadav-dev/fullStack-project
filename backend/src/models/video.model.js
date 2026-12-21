import mongoose, { Schema } from mongoose;
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";


const videoSchema = new Schema(
  {
    videoFile:{
      type: String, //cloudinary reference link
      required:true,
    },
    thumbnail:{
      type: String, //cloudinary reference link
      required:true,
    },
    title:{
      type: String, 
      required:true,
    },
    discription:{
      type: String, 
      required:true,
    },
    durection:{
      type: Number, //cloudinary reference link se info me durection le lenge
      required:true,
    },
    views:{
      type:Number,
      default:0
    },
    isPublished:{
      type:Boolean,
      default:true
    },
    owner:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"User"
    }

  },
  { timestamp: true }
);

videoSchema.plugin(mongooseAggregatePaginate)

export const Video= mongoose.model("Video",videoSchema);