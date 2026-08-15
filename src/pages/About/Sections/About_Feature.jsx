import img1 from "../../../assets/About-img/Featuew-img/img-1.png";
import img2 from "../../../assets/About-img/Featuew-img/img-2.png";
import img3 from "../../../assets/About-img/Featuew-img/img-3.png";
import { LuTwitter } from "react-icons/lu";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";

function About_Feature() {
  return (
    <>
      <div className="Feature">
        <div className="container_1200 px-4">
          <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-10 sm:gap-5 mt-16 md:mt-[140px]">
            <div className="flex flex-col items-center text-center">
              <img
                src={img1}
                alt=""
                className="w-[260px] h-[280px] sm:w-[300px] sm:h-[330px] object-cover"
              />
              <h2 className="text-2xl sm:text-3xl mt-3">Tom Cruise</h2>
              <p>Founder & Chairman</p>
              <div className="flex gap-3 mt-3">
                <LuTwitter />
                <FaInstagram />
                <FaLinkedinIn />
              </div>
            </div>

            <div className="flex flex-col items-center text-center">
              <img
                src={img2}
                alt=""
                className="w-[260px] h-[280px] sm:w-[300px] sm:h-[330px] object-cover"
              />
              <h2 className="text-2xl sm:text-3xl mt-3">Emma Watson</h2>
              <p>Managing Director</p>
              <div className="flex gap-3 mt-3">
                <LuTwitter />
                <FaInstagram />
                <FaLinkedinIn />
              </div>
            </div>

            <div className="flex flex-col items-center text-center">
              <img
                src={img3}
                alt=""
                className="w-[260px] h-[280px] sm:w-[300px] sm:h-[330px] object-cover"
              />
              <h2 className="text-2xl sm:text-3xl mt-3">Will Smith</h2>
              <p>Product Designer</p>
              <div className="flex gap-3 mt-3">
                <LuTwitter />
                <FaInstagram />
                <FaLinkedinIn />
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-3 mt-10 sm:mt-12">
            <button className="w-3 h-3 rounded-[100px] bg-black"></button>
            <button className="w-3 h-3 rounded-[100px] bg-black"></button>
            <button className="w-3 h-3 rounded-[100px] bg-red-700"></button>
            <button className="w-3 h-3 rounded-[100px] bg-black"></button>
            <button className="w-3 h-3 rounded-[100px] bg-black"></button>
          </div>
        </div>
      </div>
    </>
  );
}

export default About_Feature;