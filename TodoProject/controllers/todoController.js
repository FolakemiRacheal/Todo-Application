const express = require("express");
const todoModel = require("../models/todoModel");
const userModel = require("../models/userModel");


exports.createTodo = async (req, res) => {
    try {
        
        const { title, content, user } = req.body;
        const createTodo = await todoModel.create({ title, content, user });

        await userModel.findByIdAndUpdate( user,{ $push: { todo: createTodo._id } }, { new: true});

        res.status(201).json({
            message: "Todo content created successfully",
            data: createTodo
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


exports.getAllForAUser = async (req, res) => {
    try {
        const userId = req.user.id;
        

        const getAllForAUser = await todoModel.find({ user: userId }).populate("user");

        if(getAllForAUser)
        res.status(200).json({
            message: "Your todos retrieved successfully",
            totalNumberOfTodos: getAllForAUser.length,
            data:getAllForAUser
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};










exports.getOne = async (req, res) => {
    try {
        const id = req.params.id;

        if (!id) {
            return res.status(400).json({
                message: "ID parameter is required"
            });
        }

        const getOne = await todoModel.findById(id);

        if (!content) {
            return res.status(404).json({
                message: "Content not found"
            });
        }

        res.status(200).json({
            message: "Content retrieved successfully",
            data: content
        });

    } catch (error) {
        res.status(500).json({
            message: error.message 
        });
    }
}






exports.getAll = async (req, res) => {
    try {
        const getAll = await todoModel.find();

        if(getAll)
             res.status(200).json({
            message: "Contents retrieved successfully",
            totalNumberOfContents: getAll.length,
            data: getAll
        });

    } catch (error) {
        res.status(500).json({
            message: error.message 
        });
    }
}



exports.updateContent = async (req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;

        const updateContent = await todoModel.findByIdAndUpdate(id, data, { new: true});

        if (!updateContent) {
            return res.status(404).json({
                message: "updateContent not found"
            });
        }

        res.status(200).json({
            message: "updateContent updated successfully",
            data: updateContent
        });

    } catch (error) {
        res.status(500).json({
            message: error.message 
        });
    }
}





exports.deleteContent = async (req, res) => {
    try {
        const id = req.params.id;

        const deleteContent = await todoModel.findByIdAndDelete(id);

        if (!deleteContent) {
            return res.status(404).json({
                message: "Content not found"
            });
        }

        res.status(200).json({
            message: "Content deleted successfully",
            data: deleteContent
        });

    } catch (error) {
        res.status(500).json({
            message: error.message 
        });
    }
}

