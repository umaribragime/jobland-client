import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import { Badge, Box, Container, IconButton, Stack } from "@mui/material";
import { NavLink } from "react-router";
export default function Navbar() {
  const authMember = true;
  return (
    <div className="navbar">
      <Container className="container">
        <Stack className="logo-section">
          <img src="./public/logo.svg" alt="" />
        </Stack>

        <Stack className="router-section">
          <Stack className="router-main">
            <Box className="router">
              <NavLink to="/"> Home Page</NavLink>
            </Box>
            <Box className="router">
              <NavLink to="/jobs">Jobs Page</NavLink>
            </Box>
            <Box className="router">
              <NavLink to="/companies"> Companies Page</NavLink>
            </Box>
            <Box className="router">
              <NavLink to="/candidates"> Candidates Page</NavLink>
            </Box>
          </Stack>
        </Stack>

        {authMember ? (
          <Stack className="login-user-box">
            <IconButton aria-label="show 4 unread messages">
              <Badge badgeContent={4} color="primary">
                <NotificationsNoneIcon />
              </Badge>
            </IconButton>
            <Box className="login-user">
              <img
                src="https://i.pinimg.com/736x/79/e8/9f/79e89fdc173fed118526a1d32e1aac61.jpg"
                alt=""
              />
              <span>Justin</span>
              <KeyboardArrowDownIcon />
            </Box>
          </Stack>
        ) : (
          <Stack className="login-section">
            <button className="reg-button"> Register </button>
            <button className="login-button"> Login </button>
          </Stack>
        )}
      </Container>
    </div>
  );
}
