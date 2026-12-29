import { useState } from "react";
import { IoMdMenu } from "react-icons/io";

const Navbar = () => {
  // State to manage mobile menu visibility
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Toggle the menu visibility
  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="bg-[#FFFBF0] shadow-md mx-4">
      <div className="max-w-[350px] md:max-w-[750px] lg:max-w-[1240px] mx-auto py-4 px-4">
        <div className="flex justify-between gap-5 items-center">
          <div className="flex justify-center items-center gap-2">
            <img src="" alt="" />
            <h1 className="text-[#A4BC46] font-semibold md:text-[25.43px]">
              Penguin{" "}
              <span className="text-[#363958] cursor-pointer">Fashion</span>
            </h1>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={handleMenuToggle}>
            <IoMdMenu size={25} />
          </button>

          {/* Desktop Menu */}
          <ul className="hidden md:flex justify-center gap-5 items-center text-[#3C3C3C]">
            <li className="font-medium text-[16px] cursor-pointer hover:underline hover:underline-offset-8">
              Home
            </li>
            <li className="font-medium text-[16px] cursor-pointer hover:underline hover:underline-offset-8">
              Products
            </li>
            <li className="font-medium text-[16px] cursor-pointer hover:underline hover:underline-offset-8">
              About Us
            </li>
            <li className="font-medium text-[16px] cursor-pointer hover:underline hover:underline-offset-8">
              Contact Us
            </li>
          </ul>
        </div>

        {/* Mobile Menu - Toggle with isMenuOpen */}
        {isMenuOpen && (
          <ul className="md:hidden flex flex-col h-screen text-center gap-4 justify-center mt-3 text-[#3C3C3C]">
            <li className="font-medium text-[16px] cursor-pointer hover:underline hover:underline-offset-8">
              Home
            </li>
            <li className="font-medium text-[16px] cursor-pointer hover:underline hover:underline-offset-8">
              Products
            </li>
            <li className="font-medium text-[16px] cursor-pointer hover:underline hover:underline-offset-8">
              About Us
            </li>
            <li className="font-medium text-[16px] cursor-pointer hover:underline hover:underline-offset-8">
              Contact Us
            </li>
          </ul>
        )}
      </div>
    </div>
  );
};

export default Navbar;
