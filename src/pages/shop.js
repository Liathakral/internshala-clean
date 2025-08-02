import SummerCollectionCard from "../components/card_carousel";
import StoreHeader from "../components/storeHeader";
import DownloadApp from "../components/download_app";
import Footer from "../components/footer";

function Shop() {
  return (
    <div className="App">
      <StoreHeader />
      <SummerCollectionCard />
      <SummerCollectionCard />
      <DownloadApp />
      <Footer />
    </div>
  );
}

export default Shop;
