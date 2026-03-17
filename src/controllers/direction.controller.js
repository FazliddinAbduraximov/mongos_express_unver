import { isValidObjectId } from "mongoose";
import directionModel from "../model/direction.model.js";
import facultyModel from "../model/faculty.model.js";

export class DirectionController {
    async create(req, res) {
        try {
            const facultyId = req.body.faculty_id;
            if (!isValidObjectId(facultyId)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: `Invalid objectId`
                });
            }
            const existsFaculty = await facultyModel.exists({ _id: facultyId });
            if (!existsFaculty) {
                return res.status(404).json({
                    statusCode: 404,
                    message: `Not found unversitet_id: ${facultyId}`
                });
            }
            const existsDirection = await directionModel.exists({ name: req.body.name, faculty_id: facultyId });
            if (existsDirection) {
                return res.status(409).json({
                    statusCode: 409,
                    message: `ALready exists name. _id: ${existsDirection._id}`
                });
            }
            const newDirection = await directionModel.create(req.body);
            return res.status(201).json({
                statusCode: 201,
                message: 'Success',
                data: newDirection
            })
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                error: {
                    message: error.message || 'Internal server error'
                }
            });
        }
    }

    async getAll(req, res) {
        try {
            const directions = await directionModel.find().populate({
                path: "faculty_id",
                populate: {
                    path: "unversity_id"
                }
            }).populate({
                path: 'group',
                populate: {
                    path: "student"
                }
            });
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: directions
            })
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                error: {
                    message: error.message || 'Internal server error'
                }
            });
        }
    }

    async getById(req, res) {
        try {
            const id = req.params.id;
            if (!isValidObjectId(id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: `Invalid objectId`
                });
            }
            const direction = await directionModel.findById(id).populate({
                path: "faculty_id",
                populate: {
                    path: "unversity_id"
                }
            }).populate({
                path: 'group',
                populate: {
                    path: "student"
                }
            });
            if (!direction) {
                return res.status(404).json({
                    statusCode: 404,
                    message: `Not found faculty: ${id}`
                });
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: direction
            })
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                error: {
                    message: error.message || 'Internal server error'
                }
            });
        }
    }

    async update(req, res) {
        try {
            const id = req.params.id;
            if (!isValidObjectId(id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: `Invalid objectId`
                });
            }

            const oldDirection = await directionModel.findById(id);
            if (!oldDirection) {
                return res.status(404).json({
                    statusCode: 404,
                    message: `Direction not found: ${id}`
                });
            }
            const facultyId = req.body.faculty_id || oldDirection.faculty_id;

            if (req.body.faculty_id) {
                const existsFaculty = await facultyModel.exists({ _id: facultyId });
                if (!existsFaculty) {
                    return res.status(404).json({
                        statusCode: 404,
                        message: `Faculty not found: ${facultyId}`
                    });
                }
            }

            const existsDirection = await directionModel.exists({ name: req.body.name, faculty_id: facultyId, _id: { $ne: id } });
            if (existsDirection) {
                return res.status(409).json({
                    statusCode: 409,
                    message: `ALready exists name. _id: ${existsDirection._id}`
                });
            }
            const updatedDirection = await directionModel.findByIdAndUpdate(id, req.body, { returnDocument: 'after', runValidators: true }).populate({
                path: "faculty_id",
                populate: {
                    path: "unversity_id"
                }
            }).populate({
                path: 'group',
                populate: {
                    path: "student"
                }
            });
            if (!updatedDirection) {
                return res.status(404).json({
                    statusCode: 404,
                    message: `Not found _id:${id}`
                });
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: updatedDirection
            })
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                error: {
                    message: error.message || 'Internal server error'
                }
            });
        }
    }

    async deleted(req, res) {
        try {
            const id = req.params.id;
            if (!isValidObjectId(id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: `Invalid objectId`
                });
            }
            const deleted = await directionModel.findByIdAndDelete(id);
            if (!deleted) {
                return res.status(404).json({
                    statusCode: 404,
                    message: `Not found faculty: ${id}`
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
            });
        }
    }
}