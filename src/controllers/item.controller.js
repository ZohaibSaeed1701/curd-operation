import { asyncHandler } from "../utils/asyncHandler.util.js";
import Item from "../models/item.model.js";

const additem = asyncHandler(async(req, res)=>{

    const {name, description, price} = req.body;
    
    console.log("name: ", name);
    console.log("description: ", description);
    console.log("price: ", price);

    if(!name || !description || !price){
        return res.status(400).json({
            message: "All Fields are required",
        })
    }

    const newItem = new Item({
        name,
        description,
        price,
    });

    const already_exist = await Item.findOne({name});
    if(already_exist){
        return res.status(400).json({
            message: "Already this Item exist",
        });
    }

    const data_save = await newItem.save();
    return res.status(201).json({
        message: "New Item Store in DataBase",
        data: data_save,
    });

});

const searchitem = asyncHandler(async(req, res) => {

    const { name } = req.body;

    if(!name){
        return res.status(400).json({
            message: "Name is requried to search",
        });
    }

    const findItem = await Item.findOne({name});
    
    if(!findItem){
        return res.status(400).json({
            message: "No item realted to this name",
        });
    }

    return res.status(200).json({
        message: "Item Found",
        item: findItem,
    });
});

const deleteitem = asyncHandler( async(req, res) => {

    const { name } = req.body;

    if(!name){
        return res.status(400).json({
            message: "Name is must required to delete",
        });
    }

    const deleteItem = await Item.findOneAndDelete({name});

    return res.status(200).json({
        message: "delete successfully",
        deleteItem: deleteItem,
    });

} );

const getallitem = asyncHandler( async(req, res) => {
    
    const data = await Item.find();

    return res.status(200).json({
        message: "Here is all the data in database",
        data: data,
    })
} );

const test = asyncHandler(async(req, res) => {
    return res.status(200).json({
        message: "Zohaib Saeed",
    });
} );

export { additem, searchitem, deleteitem, getallitem, test };
