import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, ShieldCheck, Recycle, Tag } from 'lucide-react';
import Notice from '../components/Notice';
import Carousel from '../components/animations/Carousel';
import CardSwap, { Card } from '../components/animations/CardSwap';


const HowItWorksStep = ({ number, title, description }) => (
    <div className="flex flex-col items-center text-center">
        <div className="flex items-center justify-center h-16 w-16 rounded-full bg-accent text-primary-light font-bold text-2xl mb-4 border-4 border-background-light dark:border-background-dark">{number}</div>
        <h4 className="text-lg font-semibold mb-1">{title}</h4>
        <p className="text-sm text-secondary-light dark:text-secondary-dark">{description}</p>
    </div>
);

const testimonials = [
    { 
      quote: "I sold my old iPhone in just one day — DeclutterHub made it effortless!",
      author: "Chinedu Okoro",
      role: "Seller",
      avatarUrl: "https://images.unsplash.com/photo-1607754327429-20f5c1a45a1b?q=80&w=870&auto=format&fit=crop"
    },
    { 
      quote: "Found the perfect vintage chair for my apartment. The process was smooth and the seller was lovely.",
      author: "Fatima Bello",
      role: "Buyer",
      avatarUrl: "https://images.unsplash.com/photo-1619271261942-83de6ff422f3?q=80&w=870&auto=format&fit=crop"
    },
    { 
      quote: "Finally, a Nigerian marketplace that looks and feels premium. It’s my go-to for selling my clothes.",
      author: "Aisha Bello",
      role: "Seller",
      avatarUrl: "https://images.unsplash.com/photo-1629892695237-2d43673554e2?q=80&w=774&auto=format&fit=crop"
    },
    {
      quote: "The secure payment system gave me the confidence to buy a high-value item. Highly recommended!", 
      author: "Adekunle Adebayo", 
      role: "Buyer", 
      avatarUrl: "https://images.unsplash.com/photo-1610482101653-3b03d6d0a7a4?q=80&w=870&auto=format&fit=crop"
    }
];


const LandingPage: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full flex items-center justify-center text-center overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519974719765-e6559eac2575?q=80&w=1740&auto=format&fit=crop')" }}></div>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 p-4 text-white">
          <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight">Turn Clutter Into Cash</h1>
          <h2 className="text-4xl md:text-6xl font-serif font-bold tracking-tight text-accent">Fast, Secure & Simple.</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-200">
            Join Nigeria's premier marketplace for giving your pre-loved items a new home.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register" className="w-full sm:w-auto inline-block bg-accent text-primary-light font-bold py-3 px-8 rounded-md text-lg hover:bg-accent-hover transition-transform transform hover:scale-105">
              Start Selling
            </Link>
            <Link to="/marketplace" className="w-full sm:w-auto inline-block bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-md text-lg hover:bg-white hover:text-primary-light transition-colors">
              Explore Items
            </Link>
          </div>
        </div>
      </section>

      {/* Notice Section */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Notice />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-[400px] flex items-center justify-center">
            <Carousel
                baseWidth={350}
                autoplay={true}
                loop={true}
            />
        </div>
      </section>
      
      {/* How It Works Section */}
      <section className="py-16 sm:py-24 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary-light dark:text-primary-dark">How It Works</h2>
            <p className="mt-4 text-lg text-secondary-light dark:text-secondary-dark">Selling your items is as easy as 1-2-3.</p>
          </div>
          <div className="relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 dark:bg-gray-700 hidden sm:block" style={{transform: 'translateY(-50%)'}}></div>
            <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-12">
                <HowItWorksStep number="1" title="Upload Your Item" description="Snap a photo, add details, and set your price." />
                <HowItWorksStep number="2" title="Connect with Buyers" description="Wait for interested buyers to contact you or purchase directly." />
                <HowItWorksStep number="3" title="Get Paid Securely" description="Receive your payment safely after a successful sale." />
            </div>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="py-16 sm:py-24 bg-background-light dark:bg-background-dark">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary-light dark:text-primary-dark">What Our Users Say</h2>
                <p className="mt-4 text-lg text-secondary-light dark:text-secondary-dark">Real stories from our growing community.</p>
            </div>
            <div className="h-[500px] relative flex items-center justify-center">
                <CardSwap
                    width={350}
                    height={250}
                    cardDistance={40}
                    verticalDistance={50}
                    delay={4000}
                    pauseOnHover={true}
                >
                    {testimonials.map((testimonial, index) => (
                        <Card key={index}>
                            <div className="p-6 h-full flex flex-col">
                                <p className="text-md text-secondary-light dark:text-secondary-dark flex-grow mb-4">"{testimonial.quote}"</p>
                                <div className="flex items-center">
                                    <img src={testimonial.avatarUrl} alt={testimonial.author} className="w-10 h-10 rounded-full object-cover mr-4" />
                                    <div>
                                        <p className="font-semibold text-primary-light dark:text-primary-dark">{testimonial.author}</p>
                                        <p className="text-sm text-accent">{testimonial.role}</p>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </CardSwap>
            </div>
         </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="bg-white dark:bg-gray-900 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
           <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary-light dark:text-primary-dark">Get Deals & Decluttering Tips</h2>
           <p className="mt-4 text-lg text-secondary-light dark:text-secondary-dark">Subscribe to our newsletter and stay updated with the best deals and tips.</p>
           <form className="mt-8 flex flex-col sm:flex-row max-w-lg mx-auto">
              <input type="email" placeholder="Enter your email" required className="w-full px-4 py-3 rounded-md sm:rounded-r-none bg-gray-100 dark:bg-gray-800 border-transparent focus:ring-2 focus:ring-accent focus:border-transparent" />
              <button type="submit" className="mt-2 sm:mt-0 w-full sm:w-auto px-6 py-3 rounded-md sm:rounded-l-none bg-accent text-primary-light font-semibold hover:bg-accent-hover transition-colors">
                Subscribe
              </button>
           </form>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;