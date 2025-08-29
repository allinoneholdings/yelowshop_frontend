import React from 'react';
import { FiPhone, FiMapPin, FiMail } from 'react-icons/fi';
import { FaCircleArrowRight } from "react-icons/fa6";
import {FaCcMastercard } from "react-icons/fa6";
import Paths from '../../routes/Paths';
import Logo from '../../assets/Logo-stacked.png';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', path: Paths.HOME() },
    { name: 'About', path: Paths.ABOUT() },
    { name: 'Our Products', path: Paths.PRODUCTS() },
    { name: 'Contact Us', path: Paths.CONTACT() }
  ];

  return (
    <footer className="bg-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          
          {/* Left Section - Logo and Contact Information */}
          <div className=" lg:col-span-2 ">   
            <img src={Logo} alt="Logo" className="w-28 h-auto" />
            {/* Tagline */}
            <p className="text-black mb-6 text-sm">Awesome grocery store website template</p>
            
            {/* Contact Details */}
            <div className="space-y-4">
              <div className="flex items-center space-x-1">
                <FiPhone className="w-3 h-3 text-secondary-500" />
                <span className="text-black text-sm">Phone : +94712365478</span>
              </div>
              <div className="flex items-center space-x-3">
                <FiMapPin className="w-3 h-3 text-secondary-500" />
                <span className="text-black text-sm">Address : 5171 W Campbell Ave undefined Kent</span>
              </div>
              <div className="flex items-center space-x-3">
                <FiMail className="w-3 h-3 text-secondary-500" />
                <span className="text-black text-sm">Email : info@yelow.shop</span>
              </div>
            </div>
          </div>

          {/* First Quick Links Column */}
          <div>
            <h3 className="text-lg font-bold text-black mb-4">Quick Links</h3>
            <ul className="space-y-5">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.path}
                    className="flex items-center space-x-2 text-black hover:text-secondary-500 transition-colors"
                  >
                    <FaCircleArrowRight className="w-4 h-4" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Second Quick Links Column */}
          <div>
            <h3 className="text-lg font-bold text-black mb-4">Quick Links</h3>
            <ul className="space-y-5">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.path}
                    className="flex items-center space-x-2 text-black hover:text-secondary-500 transition-colors"
                  >
                    <FaCircleArrowRight className="w-4 h-4" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Third Column - Placeholder Text and Payment Methods */}
          <div>
            <h3 className="text-lg font-bold text-black mb-4">Quick Links</h3>
            <div className="space-y-4">
              <div className="text-black text-sm">
                <p>Lorem Ipsum Dolor Lorem Ipsum</p>
                <p>Lorem Ipsum Dolor Lorem Ipsum</p>
              </div>
              <div>
                <p className="text-black font-semibold mb-3">Secured Payment Gateways</p>
                <div className="flex space-x-3">
                  <FaCcMastercard className="w-8 h-5 text-blue-600" />
                  <FaCcMastercard className="w-8 h-5 text-red-600" />
                  <FaCcMastercard className="w-8 h-5 text-blue-800" />
                  <FaCcMastercard className="w-8 h-5 text-blue-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-Footer */}
      <div className="bg-secondary-900 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-white text-center text-sm">
            @2023 Yelow.Shop All Rights Reserved. | Powered By All In One Holdings (PVT) LTD
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
