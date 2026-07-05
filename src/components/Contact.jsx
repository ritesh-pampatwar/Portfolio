import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form.current, 'YOUR_PUBLIC_KEY')
      .then((result) => {
          setStatus('Message sent successfully!');
          setIsSubmitting(false);
          e.target.reset();
      }, (error) => {
          setStatus('Failed to send the message. Please try again.');
          setIsSubmitting(false);
      });
  };

  return (
    <section id="contact" className="py-20 bg-background relative border-t border-card/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-textMain mb-4">Get In Touch</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 bg-card rounded-2xl p-8 border border-card shadow-lg"
          >
            <h3 className="text-2xl font-semibold text-textMain mb-6">Contact Information</h3>
            <p className="text-textMain/70 mb-8">
              Feel free to reach out to me for any work or suggestions below.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-background rounded-full flex items-center justify-center text-primary shrink-0">
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-textMain/50 uppercase tracking-wider">Email</h4>
                  <p className="text-textMain font-medium">engrriteshpampatwar@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-background rounded-full flex items-center justify-center text-primary shrink-0">
                  <FaPhoneAlt size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-textMain/50 uppercase tracking-wider">Phone</h4>
                  <p className="text-textMain font-medium">+91 9834039395</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-background rounded-full flex items-center justify-center text-primary shrink-0">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-textMain/50 uppercase tracking-wider">Location</h4>
                  <p className="text-textMain font-medium">Pune, Maharastra</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h4 className="text-sm font-medium text-textMain/50 uppercase tracking-wider mb-4">Follow Me</h4>
              <div className="flex gap-4">
                <a href="https://www.linkedin.com/in/ritesh-pampatwar-284726293/" target="_blank" rel="noreferrer" className="w-10 h-10 bg-background rounded-full flex items-center justify-center text-textMain hover:text-primary hover:scale-110 transition-all">
                  <FaLinkedin size={20} />
                </a>
                <a href="https://github.com/ritesh-pampatwar  " target="_blank" rel="noreferrer" className="w-10 h-10 bg-background rounded-full flex items-center justify-center text-textMain hover:text-primary hover:scale-110 transition-all">
                  <FaGithub size={20} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 bg-card rounded-2xl p-8 border border-card shadow-lg"
          >
            <form ref={form} onSubmit={sendEmail} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-textMain/70 mb-2">Your Name</label>
                  <input type="text" name="user_name" required className="w-full bg-background border border-background focus:border-primary rounded-lg px-4 py-3 text-textMain focus:outline-none transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-textMain/70 mb-2">Your Email</label>
                  <input type="email" name="user_email" required className="w-full bg-background border border-background focus:border-primary rounded-lg px-4 py-3 text-textMain focus:outline-none transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-textMain/70 mb-2">Phone Number</label>
                  <input type="tel" name="user_phone" className="w-full bg-background border border-background focus:border-primary rounded-lg px-4 py-3 text-textMain focus:outline-none transition-colors" placeholder="+1 234 567 890" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-textMain/70 mb-2">Subject</label>
                  <input type="text" name="subject" required className="w-full bg-background border border-background focus:border-primary rounded-lg px-4 py-3 text-textMain focus:outline-none transition-colors" placeholder="Project Inquiry" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-textMain/70 mb-2">Message</label>
                <textarea name="message" required rows="5" className="w-full bg-background border border-background focus:border-primary rounded-lg px-4 py-3 text-textMain focus:outline-none transition-colors resize-none" placeholder="How can I help you?"></textarea>
              </div>

              <button type="submit" disabled={isSubmitting} className="w-full bg-primary hover:bg-sky-500 text-white font-semibold py-4 rounded-lg transition-all focus:outline-none disabled:opacity-70">
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>

              {status && (
                <div className={`mt-4 p-4 rounded-lg text-sm text-center font-medium ${status.includes('success') ? 'bg-accent/20 text-accent' : 'bg-red-500/20 text-red-400'}`}>
                  {status}
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
