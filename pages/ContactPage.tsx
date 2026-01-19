import React, { useContext } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { NotificationContext } from '../contexts/NotificationContext';

const ContactPage: React.FC = () => {
  const { addNotification } = useContext(NotificationContext);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addNotification({ message: 'Your message has been sent! We will get back to you shortly.', type: 'success' });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="bg-background-light dark:bg-background-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primary-light dark:text-primary-dark">Get in Touch</h1>
          <p className="mt-4 text-lg text-secondary-light dark:text-secondary-dark">We'd love to hear from you. Here's how you can reach us.</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-semibold mb-6">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium">Full Name</label>
                <input type="text" id="name" required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md" />
              </div>
               <div>
                <label htmlFor="email" className="block text-sm font-medium">Email Address</label>
                <input type="email" id="email" required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium">Message</label>
                <textarea id="message" rows={5} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md"></textarea>
              </div>
               <div>
                <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-primary-light bg-accent hover:bg-accent-hover">
                  Send Message
                </button>
              </div>
            </form>
          </div>
          
          {/* Contact Info & Map */}
          <div className="space-y-8">
             <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
                <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
                <div className="space-y-4 text-secondary-light dark:text-secondary-dark">
                    <p className="flex items-center"><MapPin className="h-5 w-5 mr-3 text-accent" />123 Ikoyi Road, Lagos, Nigeria</p>
                    <p className="flex items-center"><Mail className="h-5 w-5 mr-3 text-accent" /> <a href="mailto:support@declutterhub.ng" className="hover:text-accent">support@declutterhub.ng</a></p>
                    <p className="flex items-center"><Phone className="h-5 w-5 mr-3 text-accent" /> <a href="tel:+2348012345678" className="hover:text-accent">+234 801 234 5678</a></p>
                </div>
            </div>
             <div className="rounded-lg shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                 <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.619899388166!2d3.424916815305103!3d6.442849825866822!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b387ee6084b%3A0x67cde6b9c9f2d573!2sIkoyi%2C%20Lagos!5e0!3m2!1sen!2sng!4v1626359051406!5m2!1sen!2sng"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    title="Our Location"
                ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
