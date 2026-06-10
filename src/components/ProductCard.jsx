
import React from 'react';

const ProductCard = ({ item }) => {
    return (
        <div
            className="
        group
        relative
        overflow-hidden
        rounded-3xl
        bg-white/70
        backdrop-blur-md
        border
        border-[#dfe7db]
        shadow-md
        hover:shadow-[0_20px_50px_rgba(46,93,62,0.15)]
        transition-all
        duration-500
        hover:-translate-y-3
        w-full
      "
        >

            {/* Image Section */}
            <div className="relative overflow-hidden">

                <img
                    src={item.image}
                    alt={item.name}
                    className="
            w-full
            h-56
            sm:h-52
            object-cover
            transition-transform
            duration-700
            group-hover:scale-110
          "
                />

                {/* Overlay */}
                <div
                    className="
            absolute
            inset-0
            bg-gradient-to-t
            from-[#1d4d33]/80
            via-[#2f6b45]/20
            to-transparent
            opacity-0
            group-hover:opacity-100
            transition-all
            duration-500
          "
                ></div>

                {/* Floating Badge */}
                <div
                    className="
            absolute
            top-4
            left-4
            px-4
            py-1.5
            rounded-full
            bg-white/80
            backdrop-blur-md
            text-[#2f6b45]
            text-xs
            font-semibold
            shadow-md
          "
                >
                    Organic
                </div>

            </div>

            {/* Content */}
            <div className="p-6">

                {/* Category */}
                <p
                    className="
            text-sm
            uppercase
            tracking-[2px]
            text-[#4f8a65]
            font-medium
            mb-2
          "
                >
                    {item.category}
                </p>

                {/* Product Name */}
                <h3
                    className="
            text-xl
            font-bold
            text-[#1f2a24]
            group-hover:text-[#2f6b45]
            transition-colors
            duration-300
            mb-4
          "
                >
                    {item.name}
                </h3>

            </div>
        </div>
    );
};

export default ProductCard;