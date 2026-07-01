const Business = require("../models/Business");
const generateToken = require("../utils/generateToken");

const signup = async (req, res) => {
    try {
        const { name, email, password, industry, tone } = req.body;

        const existingBusiness = await Business.findOne({ email });

        if (existingBusiness) {
            return res.status(400).json({
                success: false,
                message: "Email already registered",
            });
        }

        const business = await Business.create({
            name,
            email,
            password,
            industry,
            tone,
        });

        const token = generateToken(business._id);

        res.status(201).json({
            success: true,
            message: "Account created successfully",
            token,
            business: {
                id: business._id,
                name: business.name,
                email: business.email,
                industry: business.industry,
                tone: business.tone,
                plan: business.plan,
            },
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const business = await Business.findOne({ email }).select("+password");

        if (!business) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        const isMatch = await business.comparePassword(password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        const token = generateToken(business._id);

        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            business: {
                id: business._id,
                name: business.name,
                email: business.email,
                industry: business.industry,
                tone: business.tone,
                plan: business.plan,
            },
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
module.exports = {
    signup,
    login,
};