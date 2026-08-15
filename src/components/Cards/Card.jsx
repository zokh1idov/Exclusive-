import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@mui/material";
import { FaEye, FaHeart, FaStar } from "react-icons/fa";
import { PiShoppingCartLight } from "react-icons/pi";

export function Card({ img, title, sale, sell, discount, see }) {
  const [openModal, setOpenModal] = useState(false);
  return (
    <div className="flex flex-col h-full w-full">
      <Link to={"/Detail"}>
        <div className="bg-blue-50 relative w-full h-[180px] sm:h-[210px] md:h-[245px] flex items-center justify-center overflow-hidden">
          <span className="absolute bg-red-700 text-white py-1 px-3 sm:px-5 top-2 sm:top-3 left-2 sm:left-3 rounded-2xl text-xs sm:text-sm">
            -{discount}%
          </span>
          <FaHeart className="absolute right-3 top-3 text-red-600" size={18} />
          <FaEye size={18} className="absolute right-3 top-10" />
          <img
            src={img}
            alt={title}
            className="max-w-[70%] max-h-[70%] object-contain m-auto"
          />
        </div>
        <div className="mt-3 sm:mt-5">
          <h2 className="text-sm sm:text-base md:text-xl line-clamp-2 h-[40px] sm:h-[48px] md:h-[56px]">
            {title}
          </h2>
          <span className="text-red-700 text-xs sm:text-sm md:text-base">
            ${sale}
          </span>{" "}
          <span className="text-black ml-2 sm:ml-3 text-xs sm:text-sm md:text-base">
            ${sell}
          </span>
          <h1 className="flex gap-1 sm:gap-2 md:gap-3 text-yellow-500 items-center text-sm sm:text-base">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar color="gray" />
            <FaStar color="gray" />
            <span className="text-gray-600 text-xs sm:text-sm">({see})</span>
          </h1>
        </div>
      </Link>

      <Button
        variant="contained"
        sx={{
          background: "black",
          width: "100%",
          marginTop: "auto",
          fontSize: { xs: "12px", sm: "13px", md: "14px" },
        }}
        onClick={() => setOpenModal(true)}
      >
        <PiShoppingCartLight size={16} className="mr-2" />
        Add To Cart
      </Button>
    </div>
  );
}
