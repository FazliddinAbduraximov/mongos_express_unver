import { Schema, model } from "mongoose";

const GroupSchema = new Schema({
    name: { type: String, required: true, unique: true, maxlength: 100, minlength: 2, trim: true },
    direction_id: { type: Schema.Types.ObjectId, ref: "Direction" }
}, { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } });

GroupSchema.virtual('student', {
    ref: 'Student',
    localField: "_id",
    foreignField: "group_id"
})


const groupModel = model('Group', GroupSchema);

export default groupModel;