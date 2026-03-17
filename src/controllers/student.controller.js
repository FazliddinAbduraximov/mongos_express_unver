import { populate } from "dotenv";
import groupModel from "../model/group.model.js";
import studentModel from "../model/student.model.js";
import { isValidObjectId } from "mongoose";

export class StudentController {
    async create(req, res) {
        try {
            const { group_id, phone, email, } = req.body;
            if (!isValidObjectId(group_id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: 'Invalid objectId'
                })
            }
            const existsGroup = await groupModel.exists({ _id: group_id });
            if (!existsGroup) {
                return res.status(404).json({
                    statusCode: 404,
                    message: `Group not found id: ${group_id}`
                })
            }
            if (phone) {
                const existsPhone = await studentModel.exists({ phone });
                if (existsPhone) {
                    return res.status(409).json({
                        statusCode: 409,
                        message: `Already exists phone Number: ${phone}`
                    })
                }
            }
            if (email) {
                const existsEmail = await studentModel.exists({ email });
                if (existsEmail) {
                    return res.status(409).json({
                        statusCode: 409,
                        message: `Already exists email: ${email}`
                    })
                }
            }
            const newStudent = await studentModel.create(req.body);
            return res.status(201).json({
                statusCode: 201,
                message: 'Success',
                data: newStudent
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


    async getAll(req, res) {
        try {
            const students = await studentModel.find().populate({
                path:"group_id",
                populate:{
                    path:"direction_id",
                    populate:{
                        path:"faculty_id",
                        populate:{
                            path:"unversity_id"
                        }
                    }
                }
            });
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: students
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
            const student = await studentModel.findById(id).populate({
                path:"group_id",
                populate:{
                    path:"direction_id",
                    populate:{
                        path:"faculty_id",
                        populate:{
                            path:"unversity_id"
                        }
                    }
                }
            });
            if (!student) {
                return res.status(404).json({
                    statusCode: 404,
                    message: `Student not found id: ${id}`
                })
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: student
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

    async update(req, res) {
        try {
            const id = req.params.id;
            if (!isValidObjectId(id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: `Invalid objectId id:${id}`
                })
            }
            const { group_id, phone, email, } = req.body;
            if (group_id && !isValidObjectId(group_id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: `Invalid objectId id:${group_id}`
                })
            }
            if (group_id) {
                const existsGroup = await groupModel.exists({ _id: group_id });
                if (!existsGroup) {
                    return res.status(404).json({
                        statusCode: 404,
                        message: `Group not found id: ${group_id}`
                    })
                }
            }
            if (phone) {
                const existsPhone = await studentModel.exists({ phone, _id: { $ne: id } });
                if (existsPhone) {
                    return res.status(409).json({
                        statusCode: 409,
                        message: `Already exists phone Number: ${phone}`
                    })
                }
            }
            if (email) {
                const existsEmail = await studentModel.exists({ email, _id: { $ne: id } });
                if (existsEmail) {
                    return res.status(409).json({
                        statusCode: 409,
                        message: `Already exists email: ${email}`
                    })
                }
            }
            const updateStudent = await studentModel.findByIdAndUpdate(id, { $set: req.body }, { returnDocument: 'after', runValidators: true }).populate({
                path:"group_id",
                populate:{
                    path:"direction_id",
                    populate:{
                        path:"faculty_id",
                        populate:{
                            path:"unversity_id"
                        }
                    }
                }
            });
            if (!updateStudent) {
                return res.status(404).json({
                    statusCode: 404,
                    message: `Student not found id: ${id}`
                })
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: updateStudent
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
            const deleteStudent = await studentModel.findByIdAndDelete(id);
            if (!deleteStudent) {
                return res.status(404).json({
                    statusCode: 404,
                    message: `Student not found id: ${id}`
                })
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