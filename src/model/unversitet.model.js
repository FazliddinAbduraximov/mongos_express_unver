import { Schema, model } from "mongoose";


const UnversutetSchema = new Schema({
    name: { type: String, required: true, unique: true, maxlength: 100, minlength: 2, trim: true },
    foundedYear: { type: Date },
    location: { type: String },
    rector: { type: String },
    official_site: { type: String }
}, { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } });

UnversutetSchema.virtual("faculty", {
    ref: "Faculty",
    localField: "_id",
    foreignField: 'unversity_id'
})


const unversitetModel = model('University', UnversutetSchema);

export default unversitetModel;