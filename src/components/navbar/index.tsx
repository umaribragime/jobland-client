import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import { Badge, Box, Container, IconButton, Menu, MenuItem, Stack } from "@mui/material";
import { useState } from "react";
import { NavLink } from "react-router";
export default function Navbar() {
  const authMember = true;

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: any) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <div className="navbar">
      <Container className="container">
        <Stack className="logo-section">
          <img src="/public/logo.svg" alt="" />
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
              <Badge badgeContent={1} color="primary">
                <NotificationsNoneIcon />
              </Badge>
            </IconButton>
            <Box className="login-user" onClick={handleClick}>
              <img src="/image/default-user.svg" alt="" />
              <span>Justin</span>
              <KeyboardArrowDownIcon />
            </Box>
            <Menu
              id={"menu-id"}
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              slotProps={{
                list: {
                  "aria-labelledby": "menu-id",
                },
              }}
            >
              <MenuItem onClick={handleClose}>My Page</MenuItem>
              <MenuItem onClick={handleClose}>Logout</MenuItem>
            </Menu>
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
