// import React from "react";
// import { Link } from "react-router-dom";
import { FaLocationArrow, FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

const Footer = () => {
  const hours = [
    { id: 1, day: "Monday", time: "9:00 AM - 11:00 PM" },
    { id: 2, day: "Tuesday", time: "12:00 PM - 12:00 AM" },
    { id: 3, day: "Wednesday", time: "10:00 AM - 10:00 PM" },
    { id: 4, day: "Thursday", time: "9:00 AM - 9:00 PM" },
    { id: 5, day: "Friday", time: "3:00 PM - 9:00 PM" },
    { id: 6, day: "Saturday", time: "9:00 AM - 3:00 PM" },
  ];

  return (
    <div className="bg-yellow-100 text-black shadow-xl ">
      <footer className="max-w-[1440px]  mx-auto py-8 px-4">
        {/* <hr className="my-6 border-gray-300" /> */}
        <div className="flex flex-wrap gap-6">
          <div className="flex-1">
            <h1>Hospital</h1>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos
              cupiditate optio, dolorem facere dicta saepe voluptatem
              consequatur enim ad libero.
            </p>
          </div>
          <div className="flex-1">
            <h4 className="text-xl font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li className="text-gray-700 hover:text-black">Home</li>
              <li className="text-gray-700 hover:text-black"> Appointment</li>
              <li className="text-gray-700 hover:text-black">About</li>
              <li className="text-gray-700 hover:text-black">Services</li>
              <li className="text-gray-700 hover:text-black">
                Privacy and Policy
              </li>
            </ul>
          </div>
          <div className="flex-1">
            <h4 className="text-xl font-bold mb-4">Hours</h4>
            <ul className="space-y-2">
              {hours.map((element) => (
                <li
                  key={element.id}
                  className="flex justify-between text-gray-700"
                >
                  <span>{element.day}</span>
                  <span>{element.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1">
            <h4 className="text-xl font-bold mb-4">Contact</h4>
            <div className="flex items-center gap-2 mb-2">
              <FaPhone className="text-gray-700" />
              <span className="text-gray-700">999-999-9999</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <MdEmail className="text-gray-700" />
              <span className="text-gray-700">zeelab@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <FaLocationArrow className="text-gray-700" />
              <span className="text-gray-700">Karachi, Pakistan</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
