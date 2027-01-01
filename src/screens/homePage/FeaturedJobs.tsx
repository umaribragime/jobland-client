import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { Box, Container, Stack } from "@mui/material";
import { Link } from "react-router";
import JobCard from "../../components/card/JobCard";
import { useAppSelector } from "../../hook";
import { selectFeaturedJobs } from "./state";

const popularJobs = [1, 2, 3, 4];
export default function FeaturedJobs() {
  // (3) REDUX STORE SELECT
  const featuredJobs = useAppSelector(selectFeaturedJobs);
  console.log(featuredJobs);
  return (
    <Stack className="featured-jobs">
      <Container className="container">
        <Stack className="info-sec">
          <Box className="left">
            <span className="title">Featured Jobs</span>
            <p className="desc">Know your worth and find the job that qualify your life</p>
          </Box>
          <Box className="right">
            <Link to={"/jobs"}>Browse All</Link>
            <ChevronRightIcon />
          </Box>
        </Stack>
        <Stack className="wrapper">
          {popularJobs.map(() => (
            <JobCard width="634px" />
          ))}
        </Stack>
      </Container>
    </Stack>
  );
}
