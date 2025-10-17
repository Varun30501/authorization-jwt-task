const mongoose = require('mongoose');
const bcrypt = require("bcrypt");

const UserSchema = new mongoose.Schema({
    username: {
        type : String,
        required : [true, 'username requireed'],
        trim : true,
        minlength : 3,
        maxlength : 30
    },
    email: {
        type : String,
        required : [true, 'email required'],
        unique : true,
        lowercase : true,
        trim : true,
        match : [/.+@.+\..+/, 'Please fill a valid email address']
    },
    password: {
        type : String,
        required : [true, 'password required'],
        minlength : 6
    },
    createdAt: {
        type : Date,
        default : Date.now
    }
});

UserSchema.pre('save', async function(next) {
    try {
        if (!this.isModified('password')) return next();
        const saltRounds = 10;
        const hashed = await bcrypt.hash(this.password, saltRounds);
        this.password = hashed;
        next();
    } catch (error) {
        next(error);
    }
});

UserSchema.methods.comparePassword = async function(candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('user', UserSchema);