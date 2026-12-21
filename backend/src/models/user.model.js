import mongoose, { Schema } from mongoose;
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";



const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      lowerCase: true,
      trim: true,
      index: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowerCase: true,
      trim: true,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
      index: true
    },
    avatar: {
      type: String,//url aour avatar that store on cloudinary or any other site
      required: true,
      trim: true
    },
    coverimage: {
      type: String,//url aour avatar that store on cloudinary or any other site
      trim: true,
    },
    watchhistory: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Video"
      }
    ],
    password: {
      type: String,
      required: [true, "password is required"]
    },
    refreshToken: {
      type: String
    }
  }, { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    this.password = bcrypt.hash(this.password, 10)
    next()
  }

  //method bnaya khud se and schema me inject kiya 
  userSchema.methods.isPasswordCorrect = async function
    (password) {
    return await bcrypt.compare(password, this.password) //this.password bcrypt ki password and password jo user enter kiya
  }

  userSchema.methods.generateAccessToken = function () {
    return jwt.sign(
      {//======jwt me 3 cchije hoti hai 1st ye payload huaa 
        _id: this.id, //this give the reference of current object isly yha function use kiye arrow function nhi uske pass this ki property nhi hoti
        email: this.email,
        userName: this.username,
        fullName: this.fullName
      },
      process.env.ACCESS_TOKEN_SECRET, //2nd ye huaa jo env me store hai access token

      {
        expiresIn: ACCESS_TOKEN_EXPIRY   //3rd ye hai expiry 
      }

    )
  }

  userSchema.methods.generateRefreshToken = function () {
    return jwt.sign(
      {
        _id: this.id,
      },
      process.env.REFRESH_TOKEN_SECRET,
      {
        expiresIn: REFRESH_TOKEN_EXPIRY
      }
    )
  }

})
export const user = mongoose.model("USER", userSchema);