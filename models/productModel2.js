const mongoose = require('mongoose')

const productSchema2 = mongoose.Schema({
    productName : String,
    brandName : String,
    category : String,
    productImage : [],
    description : String,
    price : Number,
    sellingPrice : Number
},{
    timestamps : true
})


const productModel2 = mongoose.model("product2",productSchema2)

module.exports = productModel2