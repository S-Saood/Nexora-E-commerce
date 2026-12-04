import mongoose from "mongoose"

const productSchema = new mongoose.Schema({
  title: {
    type :String,
    required : true,
    minLength: 2,
    maxLength: 50
  }, 
  description :{
    type: String, 
    required :true,
    minLength: 10,
    maxLength: 200,
  },
  images: {
    type: [{
      type: String
    }], 
    validate: {
      validator: images => images.length <= 5, 
      message: "A product can have at most 5 images"
    }
  }, 
  price: {
    amount:{
      type: Number, 
      required: true
    }, 
    currency: {
      type: String,
      enum: ["INR", "USD"],
      default: "INR"
    }
  }, 
  sizes: [{
    size: {
      type :String, 
      enum: ["XS", "S", "M", "L", "XL", "XXL"],
      required: true
    },
    stock: {
      type: Number, 
      min: 0,
      default : 0
    }
  }],
  seller: {
    type:mongoose.Types.ObjectId,
    ref: "users", //id lo from users collection
    required: true
  }
})



/*

product: {
title: "title",
description : "test description,
images: [img_1, img_2, img_3, img_4, i,g_5],
price: {amount: 200, currency: "INR"},
sizes: [
{size: "M", stock: 5},
{size: "XS", stock: 15}
], 
seller: seller_id
}

*/


//model
const productModel = mongoose.model("products", productSchema)


export default productModel