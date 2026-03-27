const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name: String,
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: String,
    role: {
        type: String,
        enum: ['admin', 'user']
    },
    phone: {
        type: String,
        default: ''
    },
    address: {
        type: String,
        default: ''
    },
    addresses: [{
        label: { type: String, default: 'Home' },
        address: { type: String, default: '' },
        isDefault: { type: Boolean, default: false }
    }],
},
    {
        timestamps: true
    }

)
const bcrypt = require('bcrypt');
userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 12);
});
userSchema.methods.isCorrectPassword = async function (inputPassword) {
    return await bcrypt.compare(inputPassword, this.password);
};
module.exports = mongoose.model('User', userSchema);
