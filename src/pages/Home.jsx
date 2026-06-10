import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import About from './About';
import Products from './Products';
import Button from '../components/Button';

const Home = () => {
  useEffect(() => {
    // Trigger animations on scroll
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in-up');
        }
      });
    });

    document.querySelectorAll('.fade-in-up').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Hero />
      <About />
      <Products />

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="container text-center">
          <div className="max-w-4xl mx-auto fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Ready to Transform
              <br />
              Your Formulations?
            </h2>
            <p className="text-xl mb-10 opacity-90">
              Partner with us to create the next generation of clean, effective cosmetics.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/products">
                <Button size="lg" className="shadow-2xl hover:shadow-3xl">
                  Explore Ingredients
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;



