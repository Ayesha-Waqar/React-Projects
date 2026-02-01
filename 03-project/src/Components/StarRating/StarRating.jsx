import React, { useState } from "react";
import { FaStar } from "react-icons/fa";

const StarRating = ({ noOfStars = 10 }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <div className="star-rating flex items-center gap-2 p-4 bg-white rounded-xl shadow-md w-fit">
      {[...Array(Number(noOfStars))].map((_, index) => {
        const value = index + 1;

        return (
          <FaStar
            key={value}
            size={36}
            className={`cursor-pointer transition-all duration-200 ease-in-out
              ${
                value <= (hover || rating)
                  ? "text-amber-400 scale-110"
                  : "text-gray-300"
              }`}
            onClick={() => setRating(value)}
            onMouseEnter={() => setHover(value)}
            onMouseLeave={() => setHover(0)}
          />
        );
      })}
    </div>
  );
};

export default StarRating;
