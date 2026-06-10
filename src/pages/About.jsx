
import React from 'react';

const About = () => {
  return (
    <section
      className="
        section-padding
        bg-gradient-to-b
        from-[#fdfcf8]
        via-[#f5f8f2]
        to-[#eef3ea]
      "
    >
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-16 fade-in-up">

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
            About Organic Speciality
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
            About Organic Speciality
            <br />

            <span className="heading-gradient">
              Where Nature Meets
            </span>
          </h2>

        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* LEFT CONTENT */}
          <div className="space-y-8 fade-in-up">

            <div
              className="
                premium-card
                p-8
                hover:-translate-y-2
              "
            >
              <p
                className="
                  text-lg
                  text-[#4e5b52]
                  leading-relaxed
                "
              >
                Organic Speciality is a
                <span className="font-semibold text-[#1d4d33]">
                  {' '}science-driven supplier
                </span>

                of high-performance ingredients for the personal care and cosmetic industry.

                Guided by our philosophy
                <span className="italic text-[#2f6b45]">
                  {' '}“Nature Powered, Science Perfected,”
                </span>

                we combine the richness of botanical resources with the precision of modern cosmetic science.

                <br /><br />

                Our portfolio includes Natural Extracts, Natural Oils, Butters,
                Rheology Modifiers, Scrubbing Agents, Sunscreen Agents,
                and Specialty Functional Ingredients designed to support advanced skincare,
                haircare, and personal care formulations.
              </p>
            </div>

            <div
              className="
                premium-card
                p-8
                hover:-translate-y-2
              "
            >
              <h3
                className="
                  text-2xl
                  font-semibold
                  text-[#2f6b45]
                  mb-4
                "
              >
                Botanical Innovation
              </h3>

              <p
                className="
                  text-[#4e5b52]
                  leading-relaxed
                "
              >
                We believe the future of cosmetics lies in intelligent botanical innovation—
                transforming nature’s powerful plant compounds into functional ingredients
                that enhance product performance and efficacy.
              </p>
            </div>

          </div>

          {/* RIGHT CONTENT */}
          <div className="grid gap-6 fade-in-up">

            <div
              className="
                premium-card
                p-8
                hover:-translate-y-2
              "
            >
              <h3
                className="
                  text-2xl
                  font-semibold
                  text-[#2f6b45]
                  mb-4
                "
              >
                Our Commitment
              </h3>

              <p
                className="
                  text-[#4e5b52]
                  leading-relaxed
                "
              >
                Driven by quality, innovation, and integrity,
                we are committed to building long-term partnerships
                with cosmetic brands and formulators through reliable ingredients,
                transparent sourcing, and consistent results.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 fade-in-up delay-1">

              <div
                className="
                  premium-card
                  text-center
                  p-8
                  hover:-translate-y-2
                "
              >
                <div
                  className="
                    text-3xl
                    font-bold
                    heading-gradient
                    mb-2
                  "
                >
                  50+
                </div>

                <div className="text-[#4e5b52] font-medium">
                  Natural Extracts
                </div>
              </div>

              <div
                className="
                  premium-card
                  text-center
                  p-8
                  hover:-translate-y-2
                "
              >
                <div
                  className="
                    text-3xl
                    font-bold
                    heading-gradient
                    mb-2
                  "
                >
                  100%
                </div>

                <div className="text-[#4e5b52] font-medium">
                  Quality Committed
                </div>
              </div>

              <div
                className="
                  premium-card
                  text-center
                  p-8
                  hover:-translate-y-2
                "
              >
                <div
                  className="
                    text-3xl
                    font-bold
                    heading-gradient
                    mb-2
                  "
                >
                  20+
                </div>

                <div className="text-[#4e5b52] font-medium">
                  Specialty Ingredients
                </div>
              </div>

              <div
                className="
                  premium-card
                  text-center
                  p-8
                  hover:-translate-y-2
                "
              >
                <div className="text-[#4e5b52] font-medium">
                  Innovation-Driven Solutions
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;