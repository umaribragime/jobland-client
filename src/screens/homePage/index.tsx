import { useEffect } from "react";
import HomeHeader from "../../components/headers/HomeHeader";
import { useAppDispatch } from "../../hook";
import type { Job } from "../../types/job";
import Advertisement from "./Advertisement";
import FeaturedJobs from "./FeaturedJobs";
import JobCategories from "./JobCategories";
import TopCompanies from "./TopCompanies";
import { setFeaturedJobs } from "./state";

const HomePage = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // (1) GET DATA FROM BACKEND
    const data: Job[] = [];

    // (2) REDUX STORE SLICE
    dispatch(setFeaturedJobs(data));
  }, []);
  return (
    <div className="home-page">
      <HomeHeader />
      <JobCategories />
      <FeaturedJobs />
      <Advertisement />
      <TopCompanies />
    </div>
  );
};

export default HomePage;
