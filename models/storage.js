import mongoose from "mongoose";
const Schema = mongoose.Schema;

const imagesSchema = new Schema({
    title: { type: String ,required: true }, 
    image: {
        url: { type: String }
    }
}, { timestamps: true });

export default mongoose.model('image', imagesSchema);
