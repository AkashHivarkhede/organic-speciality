
import React, { useState } from 'react';
import Button from '../components/Button';

const Contact = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);

    setTimeout(() => {

      alert('Thank you for your message! We will get back to you soon.');

      setFormData({
        name: '',
        email: '',
        message: ''
      });

      setIsSubmitting(false);

    }, 1500);
  };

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
        <div className="max-w-4xl mx-auto text-center mb-20 fade-in-up">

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
            Get In Touch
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
            Ready to Create
            <br />

            <span className="heading-gradient">
              Something Amazing?
            </span>
          </h2>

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
            Let's discuss your next breakthrough formulation.
            Our team is here to help.
          </p>

        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-12 fade-in-up delay-1">

          {/* Contact Info */}
          <div className="space-y-8">

            <div
              className="
                premium-card
                p-10
                hover:-translate-y-2
              "
            >

              <h3
                className="
                  text-3xl
                  font-bold
                  text-[#1d4d33]
                  mb-8
                "
              >
                Organic Speciality
              </h3>

              <div className="space-y-8">

                {/* Address */}
                <div>

                  <div
                    className="
                      text-sm
                      font-semibold
                      text-[#2f6b45]
                      uppercase
                      tracking-[2px]
                      mb-3
                    "
                  >
                    Address
                  </div>

                  <div
                    className="
                      text-lg
                      text-[#4e5b52]
                      leading-relaxed
                    "
                  >
                    Office No 4, unique estate,
                    Beverly Park,
                    Mira Road East Maharashtra
                    401105, India
                  </div>

                </div>

                {/* Phone */}
                <div>

                  <div
                    className="
                      text-sm
                      font-semibold
                      text-[#2f6b45]
                      uppercase
                      tracking-[2px]
                      mb-3
                    "
                  >
                    Phone
                  </div>

                  <div
                    className="
                      text-lg
                      text-[#4e5b52]
                    "
                  >
                    +91 90670 19950
                  </div>

                </div>

                {/* Email */}
                <div>

                  <div
                    className="
                      text-sm
                      font-semibold
                      text-[#2f6b45]
                      uppercase
                      tracking-[2px]
                      mb-3
                    "
                  >
                    Email
                  </div>

                  <div
                    className="
                      text-lg
                      text-[#4e5b52]
                    "
                  >
                    Sales@organicspeciality.com
                  </div>

                </div>

              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            className="
              premium-card
              p-10
              hover:-translate-y-2
            "
          >

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              {/* Name */}
              <div>

                <label
                  className="
                    block
                    text-sm
                    font-semibold
                    text-[#2f6b45]
                    mb-3
                  "
                >
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                  className="
                    w-full
                    px-5
                    py-4
                    rounded-2xl
                    border
                    border-[#dfe7db]
                    bg-white/70
                    backdrop-blur-md
                    focus:ring-4
                    focus:ring-[#2f6b45]/10
                    focus:border-[#2f6b45]
                    outline-none
                    transition-all
                  "
                />

              </div>

              {/* Email */}
              <div>

                <label
                  className="
                    block
                    text-sm
                    font-semibold
                    text-[#2f6b45]
                    mb-3
                  "
                >
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className="
                    w-full
                    px-5
                    py-4
                    rounded-2xl
                    border
                    border-[#dfe7db]
                    bg-white/70
                    backdrop-blur-md
                    focus:ring-4
                    focus:ring-[#2f6b45]/10
                    focus:border-[#2f6b45]
                    outline-none
                    transition-all
                  "
                />

              </div>

              {/* Message */}
              <div>

                <label
                  className="
                    block
                    text-sm
                    font-semibold
                    text-[#2f6b45]
                    mb-3
                  "
                >
                  Message
                </label>

                <textarea
                  name="message"
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us about your project..."
                  className="
                    w-full
                    px-5
                    py-4
                    rounded-2xl
                    border
                    border-[#dfe7db]
                    bg-white/70
                    backdrop-blur-md
                    focus:ring-4
                    focus:ring-[#2f6b45]/10
                    focus:border-[#2f6b45]
                    outline-none
                    transition-all
                    resize-none
                  "
                />

              </div>

              {/* Button */}
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="
                  premium-btn
                  w-full
                  h-14
                  text-base
                  font-semibold
                "
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;