const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");
const puppeteer = require('puppeteer');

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

async function generateResumePdf({resume, selfDescription, jobDescription}) {
  const resumePdfSchema = z.object({
    html: z.string().describe("the HTML content of the resume which can be converted to pdf using any library like puppeteer")
  })
  const prompt = `Generate a resume html for a candidate with the following details Resume: ${resume}
    self description: ${selfDescription}
    job description: ${jobDescription}`;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
      contents: prompt,
      response_format: {
        mime_type: "application/json",
        schema: resumePdfSchema,
      }
  });
  const jsonContent = response.text;
  const pdfBuffer = await generatePdfFromHTML(jsonContent.html);
  return pdfBuffer;
}

async function generatePdfFromHTML(htmlContent){
  const browswer = await puppeteer.launch();
  const page = await browswer.newPage();
  await page.setContent(htmlContent, {waitUntil: "networkidle0"});

  const pdfBuffer = await page.pdf({format: "A4", margin: {
    top: "20mm",
    bottom: "20mm",
    left: "15mm",
    right: "15mm"
  }});
  await browswer.close();
  return pdfBuffer;
}

module.exports = {generateInterviewReport, generateResumePdf};
