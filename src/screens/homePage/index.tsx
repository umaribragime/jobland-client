import HomeHeader from "../../components/headers/HomeHeader";
import Advertisement from "./Advertisement";
import FeaturedJobs from "./FeaturedJobs";
import JobCategories from "./JobCategories";
import TopCompanies from "./TopCompanies";

const HomePage = () => {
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
