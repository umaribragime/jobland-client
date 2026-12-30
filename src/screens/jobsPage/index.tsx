import { Route, Routes } from "react-router";
import JobDetail from "./JobDetail";
import JobList from "./JobList";

const JobsPage = () => {
  return (
    <div className="job-page">
      <Routes>
        <Route path="/" element={<JobList />} />
        <Route path="/:id" element={<JobDetail />} />
      </Routes>
    </div>
  );
};

export default JobsPage;
