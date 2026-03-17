import { Schema, model } from "mongoose";


const DirectionSchema = new Schema({
    name: { type: String, required: true, unique: true, maxlength: 100, minlength: 2, trim:true },
    head_of_department:{type:String},
    duration:{type:Number},
    faculty_id:{type:Schema.Types.ObjectId, ref:"Faculty"}
}, { timestamps: true , toJSON:{virtuals:true}, toObject:{virtuals:true}});

DirectionSchema.virtual("group",{
    ref:'Group',
    localField:'_id',
    foreignField:'direction_id'
})


const directionModel=model('Direction',DirectionSchema);

export default directionModel;