const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

// async function invokeGeminiAi(){
//     const response = await ai.models.generateContent({
//         model: "gemini-3.5-flash-lite",
//         contents: "What is jenkins? explain in 50 words."
//     });
//     console.log(response.text);
// }

const interviewReportJsonSchema = z.object({
  technicalQuestions: z
    .array(
      z.object({
        question: z
          .string()
          .describe("The technical quesiton can be asked in the interview"),
        intention: z
          .string()
          .describe("The intention of interviewer behind the question"),
        answer: z
          .string()
          .describe(
            "How to answer this question, what points to cover, what approach to take etc.",
          ),
      }),
    )
    .describe(
      "Technical questions that can be asked in the interview along with their intention and how to answer them",
    ),
  behaviouralQuestions: z
    .array(
      z.object({
        question: z
          .string()
          .describe("The technical quesiton can be asked in the interview"),
        intention: z
          .string()
          .describe("The intention of interviewer behind the question"),
        answer: z
          .string()
          .describe(
            "How to answer this question, what points to cover, what approach to take etc.",
          ),
      }),
    )
    .describe(
      "Behavioural questions that can be asked in the interview along with their intention and how to answer them",
    ),
});

const interviewReportSchema = z.fromJSONSchema(interviewReportJsonSchema);

const client = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

async function generateInterviewReport({ resume,selfDescription, jobDescription }) {
  const prompt = `
    Generate the Interview questions based on the candidate resume details: ${resume}, the job description ${jobDescription}
    and the selfDescription: ${selfDescription} give 5 questions only for each `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: interviewReportSchema,
      },
    });

    console.log(response.text);
  } catch (error) {
    console.error(error);
  }
}

module.exports = generateInterviewReport;
