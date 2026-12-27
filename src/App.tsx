import { Container } from "@mui/material";
import { Route, Routes } from "react-router";
import Navbar from "./components/navbar";
import CandidatesPage from "./screens/candidatesPage";
import CompaniesPage from "./screens/companiesPage";
import HomePage from "./screens/homePage";
import JoinPage from "./screens/joinPage";

function App() {
  return (
    <Container>
      <Navbar />
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="jobs" element={<JoinPage />} />
        <Route path="companies" element={<CompaniesPage />} />
        <Route path="candidates" element={<CandidatesPage />} />
        <Route path="join" element={<JoinPage />} />
      </Routes>
    </Container>
  );
}

export default App;
