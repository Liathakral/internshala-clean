import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ingredient from "../assets/ingredient.svg";
import { IoIosArrowForward } from "react-icons/io";
import highlight from "../assets/ingredients_page.svg";
const ProductPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    if (!id) return;
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://e-commerce-backend-for-internshala.netlify.app/api/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error("Error fetching product:", err);
      }
    };
    fetchProduct();
  }, [id]);
  const handleIngredientsClick = () => {
    navigate(`/ingredients`);
  };
  if (!product) return <p className="p-8">Loading...</p>;
  return (
    <div className="flex flex-col lg:flex-row px-6 py-10 bg-background">
      {}
      <div className="w-full lg:w-1/2 flex flex-col items-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-[90%] h-[600px] object-cover rounded-xl"
        />
        {}
        <div className="flex gap-7 mt-4">
          {[1, 2, 3].map((i) => (
            <img
              key={i}
              src={product.image}
              alt={`Thumbnail ${i}`}
              className="w-[55%] h-[55%] object-cover rounded-md border border-gray-300"
            />
          ))}
        </div>
      </div>
      {}
      <div className="w-full lg:w-1/2 space-y-8 text-[#3a3a3a] font-sans">
        <div className="space-y-2 text-left">
          <h1 className="text-[20px] lg:text-[26px] w-[90%] font-semibold leading-snug">
            {product.description}
          </h1>
          <p className="text-[14px] text-[#F79624]">
            ★ ★ ★ ★ ★ <span className="text-[#646665]">(204 reviews)</span>
          </p>
          <span className="text-[18px] font-bold text-black">
            ₹{product.price}
          </span>
          <div className="flex flex-wrap gap-2 mt-2">
            {product.quantityOptions?.length > 0 ? (
              product.quantityOptions.map((opt, idx) => (
                <button
                  key={idx}
                  className="px-3 py-[6px] border bg-[#F0F0F0] text-sm rounded-md"
                >
                  {opt.label}
                </button>
              ))
            ) : (
              <p className="text-sm text-gray-600">No size options</p>
            )}
          </div>
        </div>
        {}
        <div className="flex items-center w-full gap-3 mt-3">
          <div className="border relative flex items-center w-full py-3 rounded-xl border-heading">
            <button className="absolute text-2xl left-2">-</button>
            <span className="px-3 w-full justify-center text-md">1</span>
            <button className="absolute text-2xl right-2">+</button>
          </div>
          <button className="px-6 py-3 w-full bg-heading text-white font-bold rounded-xl hover:bg-green-700 transition">
            Add to cart
          </button>
        </div>
        {}
        <p className="text-sm text-left leading-relaxed">
          Amrutam's Kuntal Care Do-It-Yourself Hair Spa is an ayurvedic marvel
          filled to the brim with revitalizing herbs and essential oils like
          Eucalyptus oil, Triphala, Balchhad and Bhringraj. These Ayurvedic
          ingredients when fused together make a potent dollop that nourishes
          dry and frizzy hair making it soft and bouncy! This spa treatment
          revitalizes the roots, promotes growth, provides shine, coats hair
          with a moisturizing layer and is the best stress reliever! It's time
          to bring spa home and unwind.
          <br />
          It’s time to bring spa home and unwind.
        </p>
        {}
        <div>
         <h2 className="text-left flex items-center  gap-2 font-extrabold font-poppins mb-2">
              <img alt=" " src={highlight} size={30} className=" pb-1"/>
               Product Highlights
            </h2>
          <div className="grid grid-cols-2 h-[200px]  md:grid-cols-4 gap-3 pr-5">
            {[
              "Helps with Dry, Frizzy Hair",
              "Relaxes the scalp, improves hair health",
              "Makes the hair smooth and shiny",
              "Reduces hairfall, repairs damaged hair",
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-[#FDEAD2] flex flex-col justify-end font-nunito font-bold text-left   text-sm  text-gray-800 rounded-lg p-3 min-h-[72px]"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
        {}
        <div>
          <div className=" flex items-center justify-between">
            {" "}
            <h2 className="text-left flex items-center  gap-2 font-extrabold font-poppins mb-2">
              <img alt=" " src={highlight} size={30} className=" pb-1"/>
              Key Ingredients
            </h2>
            <h2 className="text-left  text-heading font-semibold font-poppins mb-2">
            View All Ingredients
            </h2>
          </div>{" "}
          <div className="grid w-[90%] cursor-pointer  grid-cols-1 sm:grid-cols-2 gap-x-7 gap-y-3 mb-6">
            {" "}
            {[...Array(4)].map((_, idx) => (
              <div
                onClick={() => handleIngredientsClick()}
                key={idx}
                className="bg-[#FDEAD2] gap-2  rounded-xl p-4 flex items-center text-left text-sm"
              >
                <img alt="" src={ingredient} className="w-12" />
                <div>
                  <p className=" font-nunito text-lg font-extrabold mb-1 ">
                    {" "}
                    Shatavari
                  </p>
                  <p className="text-sm font-nunito leading-[14px] text-gray-600">
                    Naturally enhances brain & relieves pain
                  </p>
                </div>
                <IoIosArrowForward size={26} />
              </div>
            ))}
          </div>
        </div>
        {}
        <div>
          <h2 className="text-left font-poppins font-extrabold mb-2">
            How to use
          </h2>
          <p className="text-md bg-[#FDEAD2] text-left w-[90%] font-poppins p-4 rounded-md leading-relaxed shadow">
            Mix one or two tablespoons of Herbal Child Care Malt with milk or
            100–200ml warm water and then consume twice a day or consult your
            Ayurvedic Expert to find the right Ayurvedic recipe for you.
          </p>
        </div>
        <div>
          <h2 className="text-left font-poppins font-extrabold mb-2">
            General Instructions
          </h2>
          <p className="text-md bg-[#FDEAD2] text-left w-[90%] font-poppins p-4 rounded-md leading-relaxed shadow">
            Store in a cool and dry palce away from direct sunlight. Not
            advisable for diabetic patients{" "}
          </p>
        </div>
        <div>
          <h2 className="text-left font-poppins font-extrabold mb-2">
            Commonly Asked Questions
          </h2>
          <p className="text-md bg-[#FDEAD2] text-left w-[90%] font-poppins p-4 rounded-md leading-relaxed shadow">
            <p className="text-left font-poppins font-extrabold mb-">
              Who should be using Amrutam Child Care Malt | Herbal Supplement
              for Child Care
            </p>
            Store in a cool and dry palce away from direct sunlight. Not
            advisable for diabetic patients{" "}
          </p>
        </div>
        <div>
          <p className="text-md bg-[#FDEAD2] text-left w-[90%] font-poppins p-4 rounded-md leading-relaxed shadow">
            <p className="text-left leading-8 font-poppins font-extrabold mb-">
              Why choose Amrutam Child Care Malt | Herbal Supplement for Child
              Care
            </p>
            Amrutam's Child Care Malt helps improve immunity and is useful in
            enhancing vitality and vigor in children.<br></br>
            This 100% natural Ayurvedic jam is extremely effective in fighting
            chronic diseases. Giving your little one Amrutam's Child Care Malt
            daily will help them Improve their appetite and digestion.<br></br>
            It is useful in treating anemia, general debility and maintaining a
            healthy weight. 100% Natural and Ayurvedic<br></br>
            PETA certified cruelty-free<br></br>
            Hand-picked and ethically sourced ingredients<br></br>
            AYUSH certified and US FDA approved<br></br>
          </p>
        </div>
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-2">Trusted by Locals</h2>
          <video controls className="w-full  rounded-lg shadow">
            <source src="/videos/review.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </div>
  );
};
export default ProductPage;
