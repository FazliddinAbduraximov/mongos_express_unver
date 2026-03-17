import { Schema, model } from "mongoose";


const FacultySchema = new Schema({
    name: { type: String, required: true, maxlength: 100, minlength: 2, trim:true},
    dean:{type:String},
    unversity_id:{type:Schema.Types.ObjectId, ref:"University"}
}, { timestamps: true , toJSON:{virtuals:true}, toObject:{virtuals:true}});

FacultySchema.virtual("direction",{
    ref:'Direction',
    localField:'_id',
    foreignField:'faculty_id'
})


const facultyModel=model('Faculty',FacultySchema);

export default facultyModel;