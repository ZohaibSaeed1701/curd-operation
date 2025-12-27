import mongoose from "mongoose";

const itemScehma = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        minlength: 4,
    },
    description: {
        type: String,
        required: true,
        minlength: 4,
        maxlength: 50,
    },
    price: {
        type: Number,
        required: true,
    },

},{timestamps: true});

const Item = mongoose.model("Item", itemScehma);
export default Item;