import Header from "./components/header";
import Shop from "./pages/shop";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Signup from "./components/Signup";
import Login from "./components/login";
import MainProductPage from "./pages/ProductPage";
import IngredientsPage from "./pages/Ingredients";
import ForumPage from "./pages/ForumPage";
import UserPage from "./pages/UserDashboard";
function App() {
  return (
    <Router>
      <div className="App bg-background">
        <Header />
        <Routes>
          <Route path="/" element={<Signup />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<MainProductPage />} />
          <Route path="/ingredients" element={<IngredientsPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forum" element={<ForumPage />} />
          <Route path="/UserDashboard" element={<UserPage />} />
          {}
        </Routes>
      </div>
    </Router>
  );
}
export default App;
