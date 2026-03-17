import groupModel from "../model/group.model.js";
import directionModel from "../model/direction.model.js";
import { isValidObjectId } from "mongoose";


export class GroupController {

    async create(req, res) {
        try {
            const directionId = req.body?.direction_id;
            if (!isValidObjectId(directionId)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: 'Invalid objectId'
                })
            }
            const existsDirection = await directionModel.exists({ _id: directionId });
            if (!existsDirection) {
                return res.status(404).json({
                    statusCode: 404,
                    message: `Not found direction Id: ${directionId}`
                })
            }
            const existsGroup = await groupModel.exists({ name: req.body?.name });
            if (existsGroup) {
                return res.status(409).json({
                    statusCode: 409,
                    message: `ALready exists name. _id: ${existsGroup._id}`
                })
            }
            const newGroup = await groupModel.create(req.body);
            return res.status(201).json({
                statusCode: 201,
                message: 'Success',
                data: newGroup
            })
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                error: {
                    message: error.message || "Internal server error"
                }
            });
        }
    }

    async getAll(req, res) {
        try {
            const groups = await groupModel.find().populate({
                path:'direction_id',
                populate:{
                    path:'faculty_id',
                    populate:{
                        path:"unversity_id"
                    }
                }
            }).populate('student');
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: groups
            })
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                error: {
                    message: error.message || 'Internal server error'
                }
            })
        }
    }

    async getById(req, res) {
        try {
            const id = req.params.id;
            if (!isValidObjectId(id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: 'Invalid objectId'
                })
            }
            const group = await groupModel.findById(id).populate({
                path:'direction_id',
                populate:{
                    path:'faculty_id',
                    populate:{
                        path:"unversity_id"
                    }
                }
            }).populate('student');
            if (!group) {
                return res.status(404).json({
                    statusCode: 404,
                    message: `Not found group id: ${id}`
                })
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: group
            })
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                error: {
                    message: error.message || 'Internal server error'
                }
            })
        }
    }

    async updata(req, res) {
        try {
            const id = req.params.id;
            if (!isValidObjectId(id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: 'Invalid objectId'
                })
            }
            const oldGroup = await groupModel.findById(id);
            if (!oldGroup) {
                return res.status(404).json({
                    statusCode: 404,
                    message: `Group not found: ${id}`
                });
            }

            const directionId = req.body.direction_id || oldGroup.direction_id;
            if (req.body.direction_id) {
                const existsDirection = await directionModel.exists({ _id: directionId });
                if (!existsDirection) {
                    return res.status(404).json({
                        statusCode: 404,
                        message: `Direction not found id:${directionId}`
                    })
                }
            }

            const existsGroup = await groupModel.exists({ name: req.body.name, direction_id: directionId, _id: { $ne: id } })
            if (existsGroup) {
                return res.status(409).json({
                    statusCode: 409,
                    message: `ALready exists name. _id: ${existsGroup._id}`
                });
            }

            const updataGroup = await groupModel.findByIdAndUpdate(id, {$set:req.body}, { returnDocument:'after', runValidators: true })
            .populate({
                path:'direction_id',
                populate:{
                    path:'faculty_id',
                    populate:{
                        path:"unversity_id"
                    }
                },
            }).populate('student');
            if (!updataGroup) {
                return res.status(404).json({
                    statusCode: 404,
                    message: `Not found _id:${id}`
                });
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: updataGroup
            })

        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                error: {
                    message: error.message || 'Internal server error'
                }
            })
        }
    }

    async deleted(req, res) {
        try {
            const id = req.params.id;
            if (!isValidObjectId(id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: 'Invalid objectId'
                })
            }
            const deleteGroup= await groupModel.findByIdAndDelete(id);
            if(!deleteGroup){
                return res.status(404).json({
                    statusCode: 404,
                    message: `Group not found: ${id}`
                });
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: {}
            })

        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                error: {
                    message: error.message || 'Internal server error'
                }
            })
        }
    }
}