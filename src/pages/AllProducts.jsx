
import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { subProducts } from '../Data/SubProducts';
import ProductCard from '../components/ProductCard';

const categories = [
    "All",
    "Butters",
    "Natural Oils",
    "Natural Extracts",
    "Waxes",
    "Vitamins",
    "Specialty Ingredients"
];

const ITEMS_PER_PAGE = 9;

const AllProducts = () => {

    const location = useLocation();

    const query = new URLSearchParams(location.search);

    const selectedCategory = query.get("category");

    const [search, setSearch] = useState("");

    const [currentPage, setCurrentPage] = useState(1);

    const [showSidebar, setShowSidebar] = useState(false);

    // FILTER
    let filteredProducts = subProducts.filter((p) => {

        const matchCategory =
            !selectedCategory || selectedCategory === "All"
                ? true
                : p.category === selectedCategory;

        const matchSearch =
            p.name.toLowerCase().includes(search.toLowerCase());

        return matchCategory && matchSearch;

    });

    // SORT
    if (!selectedCategory || selectedCategory === "All") {

        filteredProducts.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    // PAGINATION
    const totalPages =
        Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

    const startIndex =
        (currentPage - 1) * ITEMS_PER_PAGE;

    const paginatedProducts =
        filteredProducts.slice(
            startIndex,
            startIndex + ITEMS_PER_PAGE
        );

    return (

        <section
            className="
        min-h-screen
        py-10
        px-3
        sm:px-6
        md:px-10
        bg-gradient-to-b
        from-[#fdfcf8]
        via-[#f5f8f2]
        to-[#eef3ea]
      "
        >

            <div className="container">

                {/* HEADER */}
                <div className="mb-12 md:mb-16 text-center fade-in-up">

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
              border
              border-[#d6e5d7]
              mb-6
            "
                    >
                        Our Products
                    </div>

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
                        {selectedCategory
                            ? selectedCategory
                            : "All Products"}

                        <br />

                        <span className="heading-gradient">
                            Explore Natural Ingredients
                        </span>
                    </h2>

                </div>

                {/* MOBILE FILTER BUTTON */}
                <div className="md:hidden mb-5">

                    <button
                        onClick={() => setShowSidebar(!showSidebar)}
                        className="
              premium-btn
              w-full
              py-3
              rounded-2xl
              text-white
              font-medium
            "
                    >
                        {showSidebar
                            ? "Close Filters"
                            : "Show Filters"}
                    </button>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                    {/* SIDEBAR */}
                    <div
                        className={`
              premium-card
              p-6
              h-fit
              transition-all
              duration-300
              fade-in-up
              ${showSidebar ? "block" : "hidden"}
              md:block
            `}
                    >

                        <h2
                            className="
                text-2xl
                font-bold
                text-[#1d4d33]
                mb-6
              "
                        >
                            Categories
                        </h2>

                        {/* CATEGORY LINKS */}
                        <div className="space-y-3">

                            {categories.map((cat) => (

                                <Link
                                    key={cat}
                                    to={`/subproducts?category=${cat}`}

                                    onClick={() => {
                                        setCurrentPage(1);
                                        setShowSidebar(false);

                                        window.scrollTo({
                                            top: 0,
                                            behavior: 'smooth'
                                        });
                                    }}

                                    className={`
                    block
                    px-4
                    py-3
                    rounded-2xl
                    text-sm
                    md:text-base
                    transition-all
                    duration-300

                    ${selectedCategory === cat ||
                                            (!selectedCategory && cat === "All")

                                            ? `
                        bg-[#dff1e3]
                        text-[#2f6b45]
                        font-semibold
                        shadow-sm
                      `

                                            : `
                        text-[#4e5b52]
                        hover:bg-[#eef3ea]
                      `
                                        }
                  `}
                                >
                                    {cat}
                                </Link>

                            ))}
                        </div>

                        {/* SEARCH */}
                        <div className="mt-8">

                            <input
                                type="text"
                                placeholder="Search product..."

                                value={search}

                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    setCurrentPage(1);
                                }}

                                className="
                  w-full
                  border
                  border-[#dfe7db]
                  rounded-2xl
                  px-4
                  py-3
                  bg-white/70
                  backdrop-blur-md
                  focus:outline-none
                  focus:ring-4
                  focus:ring-[#2f6b45]/10
                  focus:border-[#2f6b45]
                  transition-all
                "
                            />

                        </div>
                    </div>

                    {/* PRODUCTS */}
                    <div className="md:col-span-3">

                        {/* TOP BAR */}
                        <div
                            className="
                flex
                flex-col
                sm:flex-row
                justify-between
                items-center
                mb-6
                gap-2
              "
                        >

                            <p
                                className="
                  text-[#4e5b52]
                  text-sm
                  sm:text-base
                "
                            >
                                {filteredProducts.length} Products Found
                            </p>

                        </div>

                        {/* PRODUCT GRID */}
                        <div
                            className="
                grid
                grid-cols-1
                sm:grid-cols-2
                md:grid-cols-2
                lg:grid-cols-3
                gap-6
                fade-in-up
              "
                        >

                            {paginatedProducts.map((item, index) => (

                                <ProductCard
                                    key={index}
                                    item={item}
                                />

                            ))}

                        </div>

                        {/* EMPTY */}
                        {filteredProducts.length === 0 && (

                            <div className="text-center mt-16">

                                <p
                                    className="
                    text-[#4e5b52]
                    text-lg
                  "
                                >
                                    No products found 😔
                                </p>

                            </div>
                        )}

                        {/* PAGINATION */}
                        {/* PAGINATION */}
                        {totalPages > 1 && (

                            <div
                                className="
            flex
            justify-center
            items-center
            flex-wrap
            gap-2
            mt-12
        "
                            >

                                {/* PREV */}
                                <button
                                    onClick={() => {

                                        setCurrentPage(prev =>
                                            Math.max(prev - 1, 1)
                                        );

                                        window.scrollTo({
                                            top: 0,
                                            behavior: 'smooth'
                                        });

                                    }}

                                    disabled={currentPage === 1}

                                    className="
                px-4
                py-2
                rounded-xl
                border
                border-[#dfe7db]
                bg-white
                text-[#4e5b52]
                hover:bg-[#eef3ea]
                transition-all
                disabled:opacity-40
                disabled:cursor-not-allowed
            "
                                >
                                    Prev
                                </button>

                                {/* FIRST PAGE */}
                                {currentPage > 2 && (

                                    <>
                                        <button
                                            onClick={() => setCurrentPage(1)}

                                            className="
                        w-10
                        h-10
                        rounded-xl
                        border
                        border-[#dfe7db]
                        bg-white
                        hover:bg-[#eef3ea]
                        transition-all
                    "
                                        >
                                            1
                                        </button>

                                        {currentPage > 3 && (
                                            <span className="px-1 text-gray-400">
                                                ...
                                            </span>
                                        )}
                                    </>

                                )}

                                {/* CURRENT RANGE */}
                                {[...Array(totalPages)].map((_, i) => {

                                    const page = i + 1;

                                    if (
                                        page === currentPage ||
                                        page === currentPage - 1 ||
                                        page === currentPage + 1
                                    ) {

                                        return (

                                            <button
                                                key={page}

                                                onClick={() => {

                                                    setCurrentPage(page);

                                                    window.scrollTo({
                                                        top: 0,
                                                        behavior: 'smooth'
                                                    });

                                                }}

                                                className={`
                            
                            w-10
                            h-10
                            rounded-xl
                            transition-all
                            font-medium

                            ${currentPage === page

                                                        ? `
                                    bg-[#2f6b45]
                                    text-white
                                    shadow-md
                                  `

                                                        : `
                                    bg-white
                                    border
                                    border-[#dfe7db]
                                    text-[#4e5b52]
                                    hover:bg-[#eef3ea]
                                  `
                                                    }
                        `}
                                            >
                                                {page}
                                            </button>

                                        );
                                    }

                                    return null;

                                })}

                                {/* LAST PAGE */}
                                {currentPage < totalPages - 1 && (

                                    <>
                                        {currentPage < totalPages - 2 && (
                                            <span className="px-1 text-gray-400">
                                                ...
                                            </span>
                                        )}

                                        <button
                                            onClick={() => setCurrentPage(totalPages)}

                                            className="
                        w-10
                        h-10
                        rounded-xl
                        border
                        border-[#dfe7db]
                        bg-white
                        hover:bg-[#eef3ea]
                        transition-all
                    "
                                        >
                                            {totalPages}
                                        </button>
                                    </>

                                )}

                                {/* NEXT */}
                                <button
                                    onClick={() => {

                                        setCurrentPage(prev =>
                                            Math.min(prev + 1, totalPages)
                                        );

                                        window.scrollTo({
                                            top: 0,
                                            behavior: 'smooth'
                                        });

                                    }}

                                    disabled={currentPage === totalPages}

                                    className="
                px-4
                py-2
                rounded-xl
                border
                border-[#dfe7db]
                bg-white
                text-[#4e5b52]
                hover:bg-[#eef3ea]
                transition-all
                disabled:opacity-40
                disabled:cursor-not-allowed
            "
                                >
                                    Next
                                </button>

                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AllProducts;