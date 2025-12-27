import { searchitem , additem, getallitem, deleteitem, test } from "../controllers/item.controller.js";
import express from "express";

const router = express.Router();

router.post("/add", additem);
router.get("/search", searchitem);
router.delete("/delete", deleteitem);
router.get("/searchall", getallitem);
router.post("/test", test);

export default router;