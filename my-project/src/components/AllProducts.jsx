import { FaCartShopping } from "react-icons/fa6";
import product1 from "../assets/products.jpeg";
// import product2 from "../assets/products2.jpeg";
// import product3 from "../assets/products3.jpeg";
// import product4 from "../assets/products4.jpeg";

const AllProducts = () => {
  return (
    <div className="max-w-[1340px] mx-auto py-4">
      <div>
        <h1 className="text-[24px] md:text-[48px] py-8 cursor-pointer font-medium text-[#97b325]">
          All Products{" "}
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 justify-between items-center">
          {/* Product 1 */}
          <div
            className="w-[300px] h-[550px]  md:w-[320px] md:h-[500px] items-center
           shadow-lg border flex flex-col px-4 bg-[#ffffff] rounded-lg
            hover:bg-[#f1eeee]"
          >
            <div className="w-full h-[283px] mx-auto cursor-pointer gap-5">
              <img
                src={product1}
                alt="Product 1"
                className="object-contain rounded-md cursor-pointer w-full h-[290px] "
              />
            </div>
            <div className="flex flex-col px-4">
              <h1
                className="text-[24px] font-semibold hover:underline 
              underline-offset-8 cursor-pointer"
              >
                Yellow Coat Jacket{" "}
              </h1>
              <p className="text-[16px] font-medium py-4 mb-4">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry.
              </p>
              <div className="flex justify-between gap-4 ">
                <h1 className="text-[25px] font-bold text-[#fbb228]">$234</h1>
                <button
                  className="flex hover:bg-black hover:text-white 
                justify-center items-center gap-2 h-[50px] w-[140px]
                 bg-[#A4BC46] rounded-md"
                >
                  <FaCartShopping
                    size={18}
                    className="text-center text-white"
                  />
                  <span className="text-center text-[16px] uppercase text-white">
                    Buy Now
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Product 2 */}
          <div className="w-[300px] h-[550px]  md:w-[320px] md:h-[500px] items-center shadow-lg border flex flex-col px-4 bg-[#ffffff] rounded-lg">
            <div className="w-full h-[283px] mx-auto cursor-pointer gap-5">
              <img
                src={product1}
                alt="Product 1"
                className="object-contain rounded-md cursor-pointer w-full h-[290px] "
              />
            </div>
            <div className="flex flex-col px-4">
              <h1 className="text-[24px] font-semibold hover:underline underline-offset-8 cursor-pointer">
                Yellow Coat Jacket{" "}
              </h1>
              <p className="text-[16px] font-medium py-4 mb-4">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry.
              </p>
              <div className="flex justify-between gap-4 ">
                <h1 className="text-[25px] font-bold text-[#fbb228]">$234</h1>
                <button className="flex hover:bg-black hover:text-white justify-center items-center gap-2 h-[50px] w-[140px] bg-[#A4BC46] rounded-md">
                  <FaCartShopping
                    size={18}
                    className="text-center text-white"
                  />
                  <span className="text-center text-[16px] uppercase text-white">
                    Buy Now
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Product 3 */}
          <div className="w-[300px] h-[550px]  md:w-[320px] md:h-[500px] items-center shadow-lg border flex flex-col px-4 bg-[#ffffff] rounded-lg">
            <div className="w-full h-[283px] mx-auto cursor-pointer gap-5">
              <img
                src={product1}
                alt="Product 1"
                className="object-contain rounded-md cursor-pointer w-full h-[290px] "
              />
            </div>
            <div className="flex flex-col px-4">
              <h1 className="text-[24px] font-semibold hover:underline underline-offset-8 cursor-pointer">
                Yellow Coat Jacket{" "}
              </h1>
              <p className="text-[16px] font-medium py-4 mb-4">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry.
              </p>
              <div className="flex justify-between gap-4 ">
                <h1 className="text-[25px] font-bold text-[#fbb228]">$234</h1>
                <button className="flex hover:bg-black hover:text-white justify-center items-center gap-2 h-[50px] w-[140px] bg-[#A4BC46] rounded-md">
                  <FaCartShopping
                    size={18}
                    className="text-center text-white"
                  />
                  <span className="text-center text-[16px] uppercase text-white">
                    Buy Now
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Product 4 */}
          <div className="w-[300px] h-[550px]  md:w-[320px] md:h-[500px] items-center shadow-lg border flex flex-col px-4 bg-[#ffffff] rounded-lg">
            <div className="w-full h-[283px] mx-auto cursor-pointer gap-5">
              <img
                src={product1}
                alt="Product 1"
                className="object-contain rounded-md cursor-pointer w-full h-[290px] "
              />
            </div>
            <div className="flex flex-col px-4">
              <h1 className="text-[24px] font-semibold hover:underline underline-offset-8 cursor-pointer">
                Yellow Coat Jacket{" "}
              </h1>
              <p className="text-[16px] font-medium py-4 mb-4">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry.
              </p>
              <div className="flex justify-between gap-4 ">
                <h1 className="text-[25px] font-bold text-[#fbb228]">$234</h1>
                <button className="flex hover:bg-black hover:text-white justify-center items-center gap-2 h-[50px] w-[140px] bg-[#A4BC46] rounded-md">
                  <FaCartShopping
                    size={18}
                    className="text-center text-white"
                  />
                  <span className="text-center text-[16px] uppercase text-white">
                    Buy Now
                  </span>
                </button>
              </div>
            </div>
          </div>
          {/* Product 5 */}
          <div className="w-[300px] h-[550px]  md:w-[320px] md:h-[500px] items-center shadow-lg border flex flex-col px-4 bg-[#ffffff] rounded-lg">
            <div className="w-full h-[283px] mx-auto cursor-pointer gap-5">
              <img
                src={product1}
                alt="Product 1"
                className="object-contain rounded-md cursor-pointer w-full h-[290px] "
              />
            </div>
            <div className="flex flex-col px-4">
              <h1 className="text-[24px] font-semibold hover:underline underline-offset-8 cursor-pointer">
                Yellow Coat Jacket{" "}
              </h1>
              <p className="text-[16px] font-medium py-4 mb-4">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry.
              </p>
              <div className="flex justify-between gap-4 ">
                <h1 className="text-[25px] font-bold text-[#fbb228]">$234</h1>
                <button className="flex hover:bg-black hover:text-white justify-center items-center gap-2 h-[50px] w-[140px] bg-[#A4BC46] rounded-md">
                  <FaCartShopping
                    size={18}
                    className="text-center text-white"
                  />
                  <span className="text-center text-[16px] uppercase text-white">
                    Buy Now
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Product 6 */}
          <div className="w-[300px] h-[550px]  md:w-[320px] md:h-[500px] items-center shadow-lg border flex flex-col px-4 bg-[#ffffff] rounded-lg">
            <div className="w-full h-[283px] mx-auto cursor-pointer gap-5">
              <img
                src={product1}
                alt="Product 1"
                className="object-contain rounded-md cursor-pointer w-full h-[290px] "
              />
            </div>
            <div className="flex flex-col px-4">
              <h1 className="text-[24px] font-semibold hover:underline underline-offset-8 cursor-pointer">
                Yellow Coat Jacket{" "}
              </h1>
              <p className="text-[16px] font-medium py-4 mb-4">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry.
              </p>
              <div className="flex justify-between gap-4 ">
                <h1 className="text-[25px] font-bold text-[#fbb228]">$234</h1>
                <button className="flex hover:bg-black hover:text-white justify-center items-center gap-2 h-[50px] w-[140px] bg-[#A4BC46] rounded-md">
                  <FaCartShopping
                    size={18}
                    className="text-center text-white"
                  />
                  <span className="text-center text-[16px] uppercase text-white">
                    Buy Now
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Product 7 */}
          <div className="w-[300px] h-[550px]  md:w-[320px] md:h-[500px] items-center shadow-lg border flex flex-col px-4 bg-[#ffffff] rounded-lg">
            <div className="w-full h-[283px] mx-auto cursor-pointer gap-5">
              <img
                src={product1}
                alt="Product 1"
                className="object-contain rounded-md cursor-pointer w-full h-[290px] "
              />
            </div>
            <div className="flex flex-col px-4">
              <h1 className="text-[24px] font-semibold hover:underline underline-offset-8 cursor-pointer">
                Yellow Coat Jacket{" "}
              </h1>
              <p className="text-[16px] font-medium py-4 mb-4">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry.
              </p>
              <div className="flex justify-between gap-4 ">
                <h1 className="text-[25px] font-bold text-[#fbb228]">$234</h1>
                <button className="flex hover:bg-black hover:text-white justify-center items-center gap-2 h-[50px] w-[140px] bg-[#A4BC46] rounded-md">
                  <FaCartShopping
                    size={18}
                    className="text-center text-white"
                  />
                  <span className="text-center text-[16px] uppercase text-white">
                    Buy Now
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Product 8 */}
          <div className="w-[300px] h-[550px]  md:w-[320px] md:h-[500px] items-center shadow-lg border flex flex-col px-4 bg-[#ffffff] rounded-lg">
            <div className="w-full h-[283px] mx-auto cursor-pointer gap-5">
              <img
                src={product1}
                alt="Product 1"
                className="object-contain rounded-md cursor-pointer w-full h-[290px] "
              />
            </div>
            <div className="flex flex-col px-4">
              <h1 className="text-[24px] font-semibold hover:underline underline-offset-8 cursor-pointer">
                Yellow Coat Jacket{" "}
              </h1>
              <p className="text-[16px] font-medium py-4 mb-4">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry.
              </p>
              <div className="flex justify-between gap-4 ">
                <h1 className="text-[25px] font-bold text-[#fbb228]">$234</h1>
                <button className="flex hover:bg-black hover:text-white justify-center items-center gap-2 h-[50px] w-[140px] bg-[#A4BC46] rounded-md">
                  <FaCartShopping
                    size={18}
                    className="text-center text-white"
                  />
                  <span className="text-center text-[16px] uppercase text-white">
                    Buy Now
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllProducts;
