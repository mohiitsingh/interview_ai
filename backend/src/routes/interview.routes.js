const express = require("express");
const interviewRouter = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");
const interviewController = require("../controllers/interview.controller");
const upload = require("../middlewares/file.middleware");

/**
 * @routes POST /api/interview
 * @description generate new interview report on the basis of user self description, resume pdf and the JD
 * @access private
 */
interviewRouter.post(
  "/",
  authMiddleware.authUser,
  upload.single("resume"),
  interviewController.generateInterviewReportController,
);

/**
 * @routes GET /api/interview/report/:interviewId
 * @description get interview report by InterviewId
 * @access private
 */
interviewRouter.get(
  "/report/:interviewId",
  authMiddleware.authUser,
  interviewController.getInterviewReportByIdController,
);

/**
 * @routes GET /api/interview/
 * @description get all the interview reports
 * @access private
 */
interviewRouter.get(
    "/report/interview",
    authMiddleware.authUser,
    interviewController.getAllInterviewReportController
)

/**
 * @routes POST /api/interview/resume/pdf
 * @description generate resume pdf on the basis of user self description, job descripiton and resume
 * @access private
 */
interviewRouter.post(
  "/resume/pdf/:interviewId",
  authMiddleware.authUser,
  interviewController.generateResumePdfController
)

module.exports = interviewRouter;
