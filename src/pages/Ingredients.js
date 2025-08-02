import StoreHeader from "../components/storeHeader";
import DownloadApp from "../components/download_app";
import Footer from "../components/footer";

import IngredientDetailPage from "../components/IngredientsPage";

function IngredientsPage() {
  return (
    <div className="App">
      <StoreHeader />
      <IngredientDetailPage />
      <DownloadApp />
      <Footer />
    </div>
  );
}

export default IngredientsPage;
