import Hero from "../components/Hero";
import BrowseCategories from "../components/BrowseCategories";
import NewArrivals from "../components/NewArrivals";
import FreeBooks from "../components/FreeBooks";
import VipBooks from "../components/VipBooks";
import HomeBanner from "../components/HomeBanner";
import ContinueReading from "../components/ContinueReading";
import { getStoredUser } from "../utils/bookAccess";

function Home() {
  const user = getStoredUser();
  const isLoggedIn = Boolean(user?._id);

  return (
    <main className="home-page">
      {isLoggedIn ? <HomeBanner /> : <Hero />}

      {/* Categories for visitors who are not logged in */}
      {!isLoggedIn && <BrowseCategories />}

      {/* Reader sections */}
      {isLoggedIn && <ContinueReading />}

      {/* Latest 6 books */}
      <NewArrivals />

      {/* These sections appear after New Arrivals */}
      <FreeBooks />
      <VipBooks />
    </main>
  );
}

export default Home;