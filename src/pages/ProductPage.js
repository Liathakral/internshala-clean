import SummerCollectionCard from "../components/card_carousel";
import DownloadApp from "../components/download_app";
import Footer from "../components/footer";
import ProductPage from "../components/MainProductPage";
import MeetExperts from "../components/ExpertReview";
import StoreHeader from "../components/storeHeader";
import ProductReviews from "../components/ProductReview";

function MainProductPage() {
  return (
    <div className="App">
      <StoreHeader />

      <ProductPage />
      <ProductReviews />
      <SummerCollectionCard />

      <MeetExperts />
      <DownloadApp />
      <Footer />
    </div>
  );
}

export default MainProductPage;
