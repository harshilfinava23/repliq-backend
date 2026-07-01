const Business = require("../models/Business");

const getProfile = async (req, res) => {
    res.status(200).json({
        success: true,
        business: req.business,
    });
};

const updateProfile = async (req, res) => {
    try {

        const { name, industry, tone } = req.body;

        const business = await Business.findById(req.business._id);

        if (!business) {
            return res.status(404).json({
                success: false,
                message: "Business not found",
            });
        }

        if (name) business.name = name;
        if (industry) business.industry = industry;
        if (tone) business.tone = tone;

        await business.save();

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            business,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

module.exports = {
    getProfile,
    updateProfile,
};