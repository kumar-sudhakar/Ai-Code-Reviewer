
const { GoogleGenerativeAI } = require("@google/generative-ai");

if (!process.env.GOOGLE_GEMINI_KEY) {
    throw new Error("GOOGLE_GEMINI_KEY is missing");
}

const genAI = new GoogleGenerativeAI(
    process.env.GOOGLE_GEMINI_KEY
);

const model = genAI.getGenerativeModel({
    model: "gemini-3.5-flash-lite",

    systemInstruction: `
        You are a senior software developer and expert code reviewer.

        Review the submitted code for:

        1. Bugs and logical errors.
        2. Code quality and readability.
        3. Performance improvements.
        4. Security vulnerabilities.
        5. Best coding practices.
        6. Scalability and maintainability.

        Explain problems clearly and provide corrected code
        wherever necessary.

        Use Markdown formatting in your response.
        Be detailed, practical, and constructive.
    `
});

async function generateContent(prompt) {
    const result = await model.generateContent(prompt);

    return result.response.text();
}

module.exports = generateContent;
