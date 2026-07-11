import mongoose from 'mongoose';

export const contactSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        lowercase: true,
        trim: true
    },
    company: {
        type: String,
        trim: true
    },
    phone: {
        type: Number
    },
    createdDate: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.model('Contact', contactSchema);