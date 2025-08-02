import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import product1 from "../assets/images/product1.png";
import product2 from "../assets/images/product2.png";
import product3 from "../assets/images/product3.png";

const sampleImages = [product1, product2, product3];

export default function SummerCollection() {
  const [products, setProducts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => {
      setItemsPerView(window.innerWidth >= 1024 ? 3 : 1);
      setCurrentIndex(0);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://e-commerce-backend-for-internshala.netlify.app/api/products");
        const data = await res.json();
        const updated = data.map((item, index) => ({
          ...item,
          image: sampleImages[index % sampleImages.length],
        }));
        setProducts(updated);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      }
    };
    fetchProducts();
  }, []);

  const handleNext = () => {
    if (currentIndex + itemsPerView < products.length) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleProductClick = (id) => {
    navigate(`/product/${id}`);
  };

  const visibleProducts = products.slice(currentIndex, currentIndex + itemsPerView);

  return (
    <section className="px-4 py-10 relative bg-background">
      <h2 className="text-lg text-start pl-[10%] font-semibold mb-4">Summer Collection</h2>

      <div className="relative w-[81%] mx-auto overflow-hidden">
        <div className="flex transition-transform duration-500 ease-in-out">
          {visibleProducts.map((item) => (
            <div
              key={item._id}
              onClick={() => handleProductClick(item._id)}
              className="flex-shrink-0 cursor-pointer lg:w-[30%] w-[400px] px-2"
            >
              <div className="relative flex flex-col">
                <img
                  src={item.image}
                  alt={item.name}
                  className="rounded-lg h-[65vh] object-cover"
                />
                <div className="py-3   flex flex-col relative justify-center  text-[#2E2F2E] font-poppins">
                  <p className="text-sm font-medium">{item.description}</p>
                  <p className="text-sm">₹{item.price}</p>
                  <p className="text-sm text-[#F79420]">★ ★ ★ ★ ★<span className="text-[#2E2F2E]">(52)</span></p>
                  <div className="bg-heading px-2 absolute text-3xl rounded-lg right-0 bottom-0 text-white">+</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          disabled={currentIndex + itemsPerView >= products.length}
          className="absolute right-8 top-1/2 -translate-y-1/2 bg-white border rounded-full w-10 h-10 shadow hover:bg-gray-100 z-10"
        >
          →
        </button>
      </div>
    </section>
  );
}
