import { FaTruck } from "react-icons/fa";
import { FaHeadset } from "react-icons/fa";
import { FaShieldAlt } from "react-icons/fa";

function About_BenefitCard() {
  return (
    <>
      <div className="BenefitCard">
        <div className="container_1200 px-4 mt-10">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-10 sm:gap-16 lg:gap-35 mt-16 md:mt-[140px]">
            <div className="flex flex-col items-center text-center max-w-[270px]">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-black flex items-center justify-center">
                <FaTruck
                  size={35}
                  color="white"
                  className="sm:w-[50px] sm:h-[50px]"
                />
              </div>
              <h1 className="mt-4 text-lg sm:text-xl font-bold">
                FREE AND FAST DELIVERY
              </h1>
              <p className="text-gray-500 text-sm mt-2">
                Free delivery for all orders over $140
              </p>
            </div>

            <div className="flex flex-col items-center text-center max-w-[270px]">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white border border-gray-200 flex items-center justify-center">
                <FaHeadset
                  size={35}
                  color="black"
                  className="sm:w-[50px] sm:h-[50px]"
                />
              </div>
              <h1 className="mt-4 text-lg sm:text-xl font-bold">
                24/7 CUSTOMER SERVICE
              </h1>
              <p className="text-gray-500 text-sm mt-2">
                Friendly 24/7 customer support
              </p>
            </div>

            <div className="flex flex-col items-center text-center max-w-[270px]">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-black flex items-center justify-center">
                <FaShieldAlt
                  size={35}
                  color="white"
                  className="sm:w-[50px] sm:h-[50px]"
                />
              </div>
              <h1 className="mt-4 text-lg sm:text-xl font-bold">
                MONEY BACK GUARANTEE
              </h1>
              <p className="text-gray-500 text-sm mt-2 mb-5">
                We reurn money within 30 days
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default About_BenefitCard;
