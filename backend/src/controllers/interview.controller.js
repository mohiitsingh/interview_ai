const pdfParse = require("pdf-parse");
const {generateInterviewReport, generateResumePdf} = require("../services/ai.service")
const interviewReportModel = require("../models/interviewReport.model");

async function generateInterviewReportController(req, res){
    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText();
    const {selfDescription, jobDescription} = req.body;

    const interviewReportByAi = await generateInterviewReport({
        resume: resumeContent.text,
        selfDescription,
        jobDescription
    });

    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...interviewReportByAi
    });

    res.status(201).json({
        success: true,
        message: "interview report generated successfully",
        interviewReport
    })
}

async function getInterviewReportByIdController(req, res){
    const {interviewId} = req.params;
    const interviewReport= await interviewReportModel.findOne({_id: interviewId, user: req.user.id});

    if(!interviewReport){
        return res.status(404).json({
            message: "Interview report not found"
        })
    }
    res.status(200).json({
        message: "Interview report fetched successfully",
        interviewReport
    })
}

async function getAllInterviewReportController(req, res){
    const {userId} = req.params;
    const reports = await interviewReportModel.find({user: req.user_id}).sort({createdAt: -1})
        .select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behaviouralQuestions");
        res.status(200).json({
            message: "Interview reports fetched successfully",
            reports
        })
}

async function generateResumePdfController(req, res){
    const {interviewId} = req.params;
    const interviewReport = await interviewModel.findById(interviewId);
    if(!interviewReport){
        return res.status(404).json({
            message: "Interview report not found"
        })
    }

    const {resume, jobDescription, selfDescription} = interviewReport;
    const pdfBuffer = await generateResumePdf({resume, selfDescription, jobDescription});
    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
    });
    res.send(pdfBuffer);
}

module.exports = {generateInterviewReportController, getInterviewReportByIdController, getAllInterviewReportController, generateResumePdfController};