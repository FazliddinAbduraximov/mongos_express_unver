import { Schema, model } from "mongoose";

const StudentSchema = new Schema({
    fullname: { type: String, required: true, maxlength: 50, minlength: 2, trim: true },
    age: { type: Number },
    email: { type: String, unique: true },
    phone: { type: String, maxlength: 13, minlength: 9, unique: true },
    gender: { type: String, enum: ['male', 'female'], default: 'male' },
    gpa: { type: Number, min: 0, max: 5 },
    group_id: { type: Schema.Types.ObjectId, ref: "Group", required: true }
})

const studentModel = model('Student', StudentSchema);

export default studentModel;
