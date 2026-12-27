import { Box, Container } from "@mui/material";
import { NavLink, Route, Routes } from "react-router";
import "./App.css";

function App() {
  return (
    <Container>
      <h1>React Application</h1>
      <NavLink to="/" end>
        Home
      </NavLink>
      <NavLink to="/about" end>
        About
      </NavLink>
      <Routes>
        <Route index element={<div> Home Page </div>} />
        <Route path="about" element={<div> About page</div>} />
      </Routes>
      <Box component="section" sx={{ p: 2, mt: 5, border: "1px dashed gray" }}>
        This Box renders as an HTML section element.
      </Box>
    </Container>
  );
}

export default App;
