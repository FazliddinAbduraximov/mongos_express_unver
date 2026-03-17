import { isValidObjectId } from "mongoose";
import facultyModel from "../model/faculty.model.js";
import unversitetModel from "../model/unversitet.model.js";
import { populate } from "dotenv";

export class FacultyController {
    async create(req, res) {
        try {
            const inverId = req.body.unversity_id;
            if (!isValidObjectId(inverId)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: `Invalid objectId`
                });
            }
            const existsUnver = await unversitetModel.exists({ _id: inverId });
            if (!existsUnver) {
                return res.status(404).json({
                    statusCode: 404,
                    message: `Not found unversitet_id: ${inverId}`
                });
            }
            const existsFaculty = await facultyModel.exists({ name: req.body.name, unversity_id: inverId });
            if (existsFaculty) {
                return res.status(409).json({
                    statusCode: 409,
                    message: `ALready exists name. _id: ${existsFaculty._id}`
                });
            }
            const newFaculty = await facultyModel.create(req.body);
            return res.status(201).json({
                statusCode: 201,
                message: 'Success',
                data: newFaculty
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
            const faculties = await facultyModel.find()
                .populate('unversity_id')
                .populate({
                    path: 'direction',
                    populate: {
                        path: 'group',
                        populate: {
                            path: 'student'
                        }
                    }
                });
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: faculties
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
            const faculty = await facultyModel.findById(id).populate('unversity_id')
                .populate({
                    path: 'direction',
                    populate: {
                        path: 'group',
                        populate: {
                            path: 'student'
                        }
                    }
                });
            if (!faculty) {
                return res.status(404).json({
                    statusCode: 404,
                    message: `Not found faculty: ${id}`
                });
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: faculty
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
                    message: "Invalid objectId"
                });
            }

            const oldFaculty = await facultyModel.findById(id);
            if (!oldFaculty) {
                return res.status(404).json({
                    statusCode: 404,
                    message: `Faculty not found: ${id}`
                });
            }

            const univerId = req.body.unversity_id || oldFaculty.unversity_id;
            if (req.body.unversity_id) {
                const existsUnver = await unversitetModel.exists({ _id: univerId });
                if (!existsUnver) {
                    return res.status(404).json({
                        statusCode: 404,
                        message: `University not found: ${univerId}`
                    });
                }
            }

            const existsFaculty = await facultyModel.exists({
                name: req.body.name,
                unversity_id: univerId,
                _id: { $ne: id }
            });

            if (existsFaculty) {
                return res.status(409).json({
                    statusCode: 409,
                    message: "Faculty already exists in this university"
                });
            }

            const updatedFaculty = await facultyModel.findByIdAndUpdate(id, { $set: req.body }, { returnDocument: "after", runValidators: true }).populate('unversity_id')
                .populate({
                    path: 'direction',
                    populate: {
                        path: 'group',
                        populate: {
                            path: 'student'
                        }
                    }
                });

            return res.status(200).json({
                statusCode: 200,
                message: "Success",
                data: updatedFaculty
            });

        } catch (error) {

            return res.status(500).json({
                statusCode: 500,
                error: {
                    message: error.message || "Internal server error"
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
            const deleted = await facultyModel.findByIdAndDelete(id);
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