import { Box, Container } from "@mui/material";
import { NavLink, Route, Routes } from "react-router";
import CandidatesPage from "./screens/candidatesPage";
import CompaniesPage from "./screens/companiesPage";
import HomePage from "./screens/homePage";
import JoinPage from "./screens/joinPage";

function App() {
  return (
    <Container>
      <h1>React Application</h1>
      <div>
        <NavLink to="/" end>
          Home
        </NavLink>
      </div>
      <div>
        <NavLink to="/jobs" end>
          Jobs
        </NavLink>
      </div>
      <div>
        <NavLink to="/companies" end>
          Companies
        </NavLink>
      </div>
      <div>
        <NavLink to="/candidates" end>
          Candidates
        </NavLink>
      </div>
      <div>
        <NavLink to="/join" end>
          Join
        </NavLink>
      </div>

      <Routes>
        <Route index element={<HomePage />} />
        <Route path="jobs" element={<JoinPage />} />
        <Route path="companies" element={<CompaniesPage />} />
        <Route path="candidates" element={<CandidatesPage />} />
        <Route path="join" element={<JoinPage />} />
      </Routes>

      <Box component="section" sx={{ p: 2, mt: 5, border: "1px dashed gray" }}>
        This Box renders as an HTML section element.
      </Box>
    </Container>
  );
}

export default App;
