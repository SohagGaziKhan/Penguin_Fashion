import header from "../assets/header.jpeg";
import { FaCartShopping } from "react-icons/fa6";

const Header = () => {
  return (
    <div className="bg-[#FFFBF0] mx-4">
      <div
        className=" mx-auto py-12 flex flex-col md:flex-row justify-between items-center gap-5
      max-w-[350px] md:max-w-[750px] lg:max-w-[1240px]  "
      >
        <div className="flex flex-col gap-5 py-4 md:w-1/2">
          <h1 className="text-[40px] md:text-[80px] cursor-pointer font-medium text-[#FABE4C] leading-[40px] md:leading-[80px]">
            Be the Penguins <br />{" "}
            <span className="py-1 text-[black]">of Winter</span>
          </h1>
          <p className="text-[14px] md:text-[16px] font-normal text-[#3E3E3E]">
            Lorem Ipsum is simply dummy text of the printing <br /> and
            typesetting industry.
          </p>
          <button className="flex hover:bg-black hover:text-white justify-center items-center gap-2 h-[50px] md:h-[60px] w-[150px] md:w-[170px] bg-[#A4BC46] rounded-md">
            <FaCartShopping size={18} className="text-center text-white" />
            <span className="text-center text-[14px] md:text-[16px] uppercase text-white">
              Buy Now
            </span>
          </button>
        </div>
        <div className="md:w-1/2">
          <img
            src={header}
            alt="Header Image"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default Header;
