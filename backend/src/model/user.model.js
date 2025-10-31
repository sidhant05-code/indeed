import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true
    },
    role:{
        type: String,
        enum: ["job-seeker", "job-poster"]
    },
    password: {
        type: String,
        required: true
    },
    phone: {
        type: String,
    },
    location: String,
    skills: [String],
    education: String,
    experience: String,
    githubLink: {
        type: String,
        default: "",
    }
}, {
    timestamps: true,
});
userSchema.pre("save",async(password) => {
    if(this.isModified("password")) return next();
    const salt = genSalt(10); // random string
    this.password = await bcrypt.hash(this.password,salt);
    next();
})
    
   userSchema

const User = mongoose.model('User', userSchema);

export default User;
