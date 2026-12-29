import { FaFacebook, FaYoutube, FaWhatsapp } from "react-icons/fa";

const Reviews = () => {
  const teamMembers = [
    {
      name: "Harry ",
      image:
        "https://img.freepik.com/free-photo/portrait-successful-man-having-stubble-posing-with-broad-smile-keeping-arms-folded_171337-1267.jpg",
      description: "Lorem ipsum, consectetur adipisicing elit.",
    },
    {
      name: "Robart",
      image:
        "https://www.shutterstock.com/image-photo/young-brazilian-man-isolated-on-260nw-2242569333.jpg",
      description: "Lorem ipsum, consectetur adipisicing elit.",
    },
    {
      name: "Shakib Al Hasan",
      image:
        "https://t4.ftcdn.net/jpg/03/25/73/59/360_F_325735908_TkxHU7okor9CTWHBhkGfdRumONWfIDEb.jpg",
      description: "Lorem ipsum, consectetur adipisicing elit.",
    },
    {
      name: "King Virat Kohli",
      image:
        "https://t3.ftcdn.net/jpg/04/99/52/88/360_F_499528842_p6dwrEOzXN5r2yqPLo8Kxs2hCsEF9687.jpg",
      description: "Lorem ipsum, consectetur adipisicing elit.",
    },
  ];

  return (
    <div className="team w-full py-[70px] bg-[#f5ebd0]">
      <h1
        className="text-black text-[30px] lg:text-[55px] py-4 lg:py-8 flex 
      items-center justify-center"
      >
        Customer{" "}
        <span className="ml-[15px] text-red-500 font-poppins">Reviews</span>
      </h1>
      <div
        className="team_box w-[100%] mx-auto flex flex-col md:flex-row items-center 
      justify-center gap-5"
      >
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="profile w-[260px] md:w-[320px] h-[320px] rounded-full mx-[15px] 
            flex items-center justify-center relative shadow-lg overflow-hidden 
            transition duration-400 hover:shadow-xl"
          >
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-full object-cover rounded-full transition
               duration-400"
            />
            <div
              className="info absolute inset-0 flex flex-col items-center 
            justify-center bg-black bg-opacity-60 text-white opacity-0 
            transition-opacity duration-300 hover:opacity-100"
            >
              <h2 className="text-[20px] md:text-[24px] font-bold mb-[15px]">
                {member.name}
              </h2>
              <p
                className="text-[14px] md:text-[16px] font-normal w-[80%] 
              text-center mb-[10px]"
              >
                {member.description}
              </p>
              <div className="team_social_icon flex space-x-2 mt-3">
                <FaFacebook
                  className="text-2xl cursor-pointer hover:text-red-500 
                transition duration-300"
                />
                <FaYoutube
                  className="text-2xl cursor-pointer hover:text-red-500 
                transition duration-300"
                />
                <FaWhatsapp
                  className="text-2xl cursor-pointer hover:text-red-500
                 transition duration-300"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
