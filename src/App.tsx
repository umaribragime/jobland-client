import { Box, Button, Container, Stack } from "@mui/material";
import "./App.css";

function App() {
  return (
    <Container>
      <h1>React Application</h1>
      <Stack direction="row">
        <Button variant="text">Text</Button>
        <Button variant="contained">Contained</Button>
        <Button variant="outlined">Outlined</Button>
      </Stack>
      <Box component="section" sx={{ p: 2, mt: 5, border: "1px dashed gray" }}>
        This Box renders as an HTML section element.
      </Box>
    </Container>
  );
}

export default App;
