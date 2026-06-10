
import React from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';
import imgPg from '../assets/image.png';
import bgimg from '../assets/hero-bg.png';

const Hero = () => {
  return (
    <section
      className="
        relative
        min-h-screen
        bg-cover
        bg-no-repeat
        bg-[68%_center]
        md:bg-[72%_center]
        flex
        items-center
        overflow-hidden
      "
      style={{
        backgroundImage: `url(${bgimg})`,
        backgroundPosition: `top center`
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/40 md:bg-white/10"></div>

      <div className="container relative z-10 mx-auto px-5 sm:px-8 lg:px-16">

        {/* Content */}
        <div
          className="
            w-full
            max-w-xl
            pt-28
            pb-20
            md:pt-32
            lg:pt-24
          "
        >

          {/* Small Heading */}
          <p
            className="
              text-green-800
              font-semibold
              uppercase
              tracking-[4px]
              text-xs
              sm:text-sm
              mb-3
            "
          >
            Organic Speciality
          </p>

          {/* Main Heading */}
          <h1
            className="
              font-bold
              leading-tight
              text-green-900
              text-4xl
              sm:text-5xl
              md:text-6xl
              lg:text-7xl
            "
          >
            Nature Powered,
            <br />

            <span className="text-green-600">
              Science Perfected
            </span>
          </h1>

          {/* Description */}
          <p
            className="
              mt-5
              text-gray-700
              leading-relaxed
              text-base
              sm:text-lg
              md:text-xl
              max-w-lg
            "
          >
            Pioneering botanical innovation for the future of cosmetics.
            Where nature's richest compounds meet cutting-edge science.
          </p>

          {/* Buttons */}
          <div
            className="
              flex
              flex-col
              sm:flex-row
              gap-3
              mt-8
            "
          >

            {/* Explore Products */}
            <Link to="/products">
              <Button
                size="md"
                className="
                  group
                  bg-green-700
                  hover:bg-green-800
                  text-white
                  rounded-xl
                  px-5
                  py-2.5
                  text-sm
                  sm:text-base
                "
              >
                Explore Products

                <svg
                  className="
                    w-4
                    h-4
                    ml-2
                    group-hover:translate-x-1
                    transition-transform
                  "
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Button>
            </Link>

            {/* Learn More */}
            <Link to="/about">
              <Button
                size="md"
                variant="outline"
                className="
                  group
                  border-2
                  border-green-700
                  text-green-700
                  hover:bg-green-700
                  hover:text-white
                  rounded-xl
                  px-5
                  py-2.5
                  text-sm
                  sm:text-base
                  bg-white/70
                  backdrop-blur-sm
                "
              >
                Learn More

                <svg
                  className="
                    w-4
                    h-4
                    ml-2
                    group-hover:translate-x-1
                    transition-transform
                  "
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Button>
            </Link>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;