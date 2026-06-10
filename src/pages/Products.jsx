
import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import { ProductImages } from "../Data/ProductImages";

const productCategories = [
  {
    title: 'Botanical Expertise',
    description: 'Advanced plant-based actives for superior performance',
    image: ProductImages.BotinicalExpertise,
  },
  {

    title: 'Natural Extracts',
    description: 'Pure, potent botanical extracts for premium formulations',
    image: ProductImages.NaturalExtracts,
  },
  {
    title: 'Natural Oils',
    description: 'Cold-pressed, nutrient-rich oils for skin nourishment',
    image: ProductImages.NaturalOils,
  },
  {
    title: 'Butters',
    description: 'Rich, creamy butters for deep moisturization',
    image: ProductImages.Butters,
  },
  {
    title: 'Specialty Ingredients',
    description: 'Innovative functional ingredients for targeted benefits',
    image: ProductImages.SepcialtyIngredients,
  },
];

const featuredProduct = {
  title: 'Orgogel ACP 1',
  description:
    'Revolutionary rheology modifier with superior texture control and stability. Perfect for clean beauty formulations.',
  image:
    'https://images.unsplash.com/photo-1587372900458-7e75e977a8aa?w=1200&h=500&fit=crop',
};

const Products = ({ full = false }) => {
  return (
    <section
      className="
        section-padding
        relative
        overflow-hidden
        bg-gradient-to-b
        from-[#fdfcf8]
        via-[#f5f8f2]
        to-[#eef3ea]
      "
    >

      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-green-100/40 rounded-full blur-3xl"></div>

      <div className="container relative z-10">

        {/* Heading */}
        <div className="text-center mb-16 fade-in-up">

          {/* Badge */}
          <div
            className="
              inline-block
              px-6
              py-3
              bg-[#dff1e3]
              text-[#2f6b45]
              rounded-full
              text-sm
              font-semibold
              shadow-sm
              backdrop-blur-sm
              border
              border-[#d6e5d7]
              mb-6
            "
          >
            Our Products
          </div>

          {/* Title */}
          <h2
            className="
              text-4xl
              md:text-5xl
              font-bold
              text-[#1d4d33]
              mb-6
              leading-tight
            "
          >
            Premium Ingredients
            <br />

            <span className="heading-gradient">
              From Nature
            </span>
          </h2>

          {/* Subtitle */}
          <p
            className="
              text-lg
              md:text-xl
              text-[#4e5b52]
              max-w-2xl
              mx-auto
              leading-relaxed
            "
          >
            Discover our curated collection of high-performance
            cosmetic ingredients crafted through botanical innovation.
          </p>

        </div>

        {/* Featured Product */}
        {full && (
          <div className="max-w-5xl mx-auto mb-20 fade-in-up delay-1">

            <div
              className="
                premium-card
                overflow-hidden
                transition-all
                duration-500
                group
              "
            >

              {/* Image */}
              <div className="relative overflow-hidden">

                <img
                  src={featuredProduct.image}
                  alt={featuredProduct.title}
                  className="
                    w-full
                    h-[400px]
                    object-cover
                    group-hover:scale-105
                    transition-transform
                    duration-700
                  "
                />

                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-[#1d4d33]/70
                    via-transparent
                    to-transparent
                  "
                ></div>

              </div>

              {/* Content */}
              <div className="p-10 md:p-14">

                <h3
                  className="
                    text-3xl
                    md:text-4xl
                    font-bold
                    text-[#1d4d33]
                    mb-5
                  "
                >
                  {featuredProduct.title}
                </h3>

                <p
                  className="
                    text-[#4e5b52]
                    text-lg
                    leading-relaxed
                    mb-8
                  "
                >
                  {featuredProduct.description}
                </p>

                <Link to="/products">
                  <Button
                    size="lg"
                    className="
                      premium-btn
                      px-8
                      py-3
                    "
                  >
                    Learn More
                  </Button>
                </Link>

              </div>
            </div>
          </div>
        )}

        {/* Product Grid */}
        <div
          className="
            grid
            md:grid-cols-2
            lg:grid-cols-3
            gap-8
            fade-in-up
            delay-2
          "
        >

          {productCategories.map((product) => (

            <div
              key={product.title}
              className="
                group
                premium-card
                overflow-hidden
                h-full
                hover:-translate-y-3
              "
            >

              {/* Image */}
              <div className="relative overflow-hidden h-64">

                <img
                  src={product.image}
                  alt={product.title}
                  className="
                    w-full
                    h-full
                    object-cover
                    group-hover:scale-110
                    transition-transform
                    duration-700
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

              </div>

              {/* Content */}
              <div className="p-8">

                <h3
                  className="
                    text-2xl
                    font-bold
                    text-[#1f2a24]
                    mb-4
                    group-hover:text-[#2f6b45]
                    transition-colors
                  "
                >
                  {product.title}
                </h3>

                <p
                  className="
                    text-[#4e5b52]
                    mb-6
                    leading-relaxed
                  "
                >
                  {product.description}
                </p>

                <Link
                  to={`/subproducts?category=${product.title}`}
                >
                  <Button
                    size="sm"
                    className="
                      premium-btn
                      w-full
                      group-hover:translate-x-1
                    "
                  >
                    See Products →
                  </Button>
                </Link>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;