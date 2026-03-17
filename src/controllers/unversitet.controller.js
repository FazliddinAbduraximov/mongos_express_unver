import { isValidObjectId } from 'mongoose';
import unversitetModel from '../model/unversitet.model.js';

export class UnversitetController {

    async create(req, res) {
        try {
            const exists = await unversitetModel.exists({ name: req.body?.name });
            if (exists) {
                return res.status(409).json({
                    statusCode: 409,
                    message: `ALready exists name. _id: ${exists._id}`
                });
            }
            const newUnversitet = await unversitetModel.create(req.body);
            return res.status(201).json({
                statusCode: 201,
                message: 'Success',
                data: newUnversitet
            });
        } catch (error) {
            res.status(500).json({
                statusCode: 500,
                error: {
                    message: error.message || 'Internal server error'
                }
            });
        }
    }

    async getAll(req, res) {
        try {
            const unversitets = await unversitetModel.find().populate({
                path:'faculty',
                populate:{
                    path:'direction',
                    populate:{
                        path:'group',
                        populate:{
                            path:'student'
                        }
                    }
                }
            });
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: unversitets
            });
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
                    message: 'Invalid objectId'
                })
            };
            const unversitet = await unversitetModel.findById(id).populate({
                path:'faculty',
                populate:{
                    path:'direction',
                    populate:{
                        path:'group',
                        populate:{
                            path:'student'
                        }
                    }
                }
            });
            if (!unversitet) {
                return res.status(404).json({
                    statusCode: 404,
                    message: 'Not found',
                })
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: unversitet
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
                    message: 'Invalid objectId'
                })
            };
            const updateUnver = await unversitetModel.findByIdAndUpdate(id, req.body, { returnDocument: 'after', runValidators: true }).populate({
                path:'faculty',
                populate:{
                    path:'direction',
                    populate:{
                        path:'group',
                        populate:{
                            path:'student'
                        }
                    }
                }
            });
            if (!updateUnver) {
                return res.status(404).json({
                    statusCode: 404,
                    message: 'Not found'
                })
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: updateUnver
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
                return res.status(404).json({
                    statusCode: 404,
                    message: 'Invalid objectId'
                })
            };
            const del = await unversitetModel.findByIdAndDelete(id);
            if (!del) {
                return res.status(404).json({
                    statusCode: 404,
                    message: 'Not found'
                })
            }
            return res.status(200).json({
                    statusCode: 200,
                    message: 'Success',
                    data:{}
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