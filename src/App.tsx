import { Route, Routes } from "react-router";
import Footer from "./components/footer";
import Navbar from "./components/navbar";
import CandidatesPage from "./screens/candidatesPage";
import CompaniesPage from "./screens/companiesPage";
import HomePage from "./screens/homePage";
import JobsPage from "./screens/jobsPage";
import JoinPage from "./screens/joinPage";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="jobs/*" element={<JobsPage />} />
        <Route path="companies" element={<CompaniesPage />} />
        <Route path="candidates" element={<CandidatesPage />} />
        <Route path="join" element={<JoinPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
