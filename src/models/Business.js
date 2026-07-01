const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const businessSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Business name is required"],
            trim: true,
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: 6,
            select: false,
        },

        industry: {
            type: String,
            default: "",
        },

        tone: {
            type: String,
            enum: ["friendly", "professional", "luxury", "casual"],
            default: "friendly",
        },

        plan: {
            type: String,
            enum: ["starter", "growth", "scale"],
            default: "starter",
        },
    },
    {
        timestamps: true,
    }
);
businessSchema.pre("save", async function () {
    if (!this.isModified("password")) {
        return;
    }

    this.password = await bcrypt.hash(this.password, 10);
});

businessSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
};

module.exports = mongoose.model("Business", businessSchema);