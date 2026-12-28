import HomeHeader from "../../components/headers/HomeHeader";
import Adverisement from "./Advertisement";
import FeaturedJobs from "./FeaturedJobs";
import JobCategories from "./JobCategories";
import TopCompanies from "./TopCompanies";

const HomePage = () => {
  return (
    <div className="home-page">
      <HomeHeader />
      <JobCategories />
      <FeaturedJobs />
      <Adverisement />
      <TopCompanies />
    </div>
  );
};

export default HomePage;
