
const aiService = require("../services/ai.service");

module.exports.getReview = async (req, res) => {
    try {
        const { code } = req.body;

        if (!code || !code.trim()) {
            return res.status(400).json({
                message: "Code is required"
            });
        }

        const response = await aiService(code);

        return res.status(200).json({
            success: true,
            review: response
        });

    } catch (error) {
        console.error("AI Review Controller Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message || "Failed to generate code review"
        });
    }
};
