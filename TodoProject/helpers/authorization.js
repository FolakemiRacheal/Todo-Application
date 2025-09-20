require("dotenv").config();
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

exports.authorization = async (req, res, next) => {
    try {
        const token = req.headers.authorization && req.headers.authorization.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                 message: "Token not provided."
                 });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const checkUser = await userModel.findById(req.user);

        if (!checkUser) {
            return res.status(404).json({
                 message: "User not found."
                 });
        }

        next();
    } catch (error) {
        res.status(401).json({
             message: "Invalid token, please log in again.",
              error: error.message
             });
    }
};
