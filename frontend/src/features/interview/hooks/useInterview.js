import {
  getAllInterviewReports,
  getInterviewReportById,
  generateInterviewReport,
} from "../services/interview.api";
import { useContext } from "react";
import { InterviewContext } from "../interview.context";

export const useInterview = () => {
    const context = useContext(InterviewContext);

    if(!context){
        throw new Error("useInterview must be use within an InterviewProvider")
    }

    const {loading, setLoading, report, setReport, reports, setReports} = context;

    const generateReport = async({jobDescription, selfDescription, resumeFile}) => {
        let response = null;
        setLoading(true);
        try {
            response = await generateInterviewReport({jobDescription, selfDescription, resumeFile});
            setReport(response.interviewReport);
        } catch (error) {
            console.error(error);
        }finally{
            setLoading(false);
        }
        return response.interviewReport;
    }

    const getReportById = async(interviewId) => {
        let response = null;
        setLoading(true);
        try {
            response = await getInterviewReportById(interviewId);
            setReport(response.interviewReport);
        } catch (error) {
            console.error(error);
        }finally{
            setLoading(false);
        }
        return response.interviewReport;
    }

    const getReports = async() => {
        let response = null;
        setLoading(true);
        try {
            response = await getAllInterviewReports();
            setReports(response.interviewReports);
        } catch (error) {
            console.error(error);
        }finally{
            setLoading(false);
        }
        return response.interviewReport;
    }

    return {loading, report, reports, generateReport, getReportById, getReports};
}