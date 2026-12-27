import "../styles/home.scss";
import { useInterview } from "../hooks/useInterview";
import { useRef, useState } from "react";
import { useNavigate } from "react-router";

const Home = () => {
  const {loading, generateReport} = useInterview();
  const [jobDescription, setJobDescription] = useState('');
  const [selfDescription, setSelfDescription] = useState('');
  const resumeInputRef = useRef();

  const navigate = useNavigate();

  const handleGenerateReport = async() => {
    const resumeFile = resumeInputRef.current.files[0];
    const data = await generateReport({jobDescription, selfDescription, resumeFile});
    navigate(`interview/${data._id}`);
  }

  return (
    <main className="home">
      <div className="interview-input-group">
        <div className="left">
        <label htmlFor="jobDescription">Job Description</label>
          <textarea
            onChange={(e) => setJobDescription(e.target.value)}
            name="jobDescription"
            id="jobDescription"
            placeholder="Enter job description"
          ></textarea>
        </div>
        <div className="right">
          <div className="input-group">
            <p>Resume <small className="high-light">(use resume and self description for better result)</small> </p>
            <label className="file-label" htmlFor="resume">Upload Resume</label>
            <input ref={resumeInputRef} hidden type="file" name="resume" id="resume" accept=".pdf" />
          </div>
          <div className="input-group">
            <label htmlFor="selfDescription">Self Description</label>
            <textarea
              onChange={(e) => setSelfDescription(e.target.value)}
              name="selfDescription"
              id="selfDescription"
              placeholder="Describe yourself in a few sentence.."
            ></textarea>
          </div>
          <button className="button primary-button"
            onClick={handleGenerateReport}
          >Generate Interview Report</button>
        </div>
      </div>
    </main>
  );
};

export default Home;
