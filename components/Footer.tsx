import React from 'react';
import { Division } from '../types';

interface FooterProps {
    division: Division;
}

const Footer: React.FC<FooterProps> = ({ division }) => {
  const isSoftware = division === Division.SOFTWARE;
  const bgColor = isSoftware ? 'bg-brand-dark' : 'bg-gray-50';
  const textColor = isSoftware ? 'text-gray-400' : 'text-gray-600';
  const headingColor = isSoftware ? 'text-white' : 'text-brand-dark';

  return (
    <footer className={`${bgColor} border-t ${isSoftware ? 'border-white/10' : 'border-gray-200'} py-12 transition-colors duration-500`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className={`text-2xl font-bold mb-4 ${headingColor}`}>Ayaan {isSoftware ? 'Software' : 'Digital'}</h3>
            <p className={`${textColor} max-w-xs`}>
              We craft digital experiences that drive growth and innovation. 
              {isSoftware ? ' Engineering the future with robust code.' : ' Elevating brands with strategic marketing.'}
            </p>
          </div>
          <div>
            <h4 className={`font-bold mb-4 ${headingColor}`}>Services</h4>
            <ul className={`space-y-2 ${textColor} text-sm`}>
              <li>{isSoftware ? 'Web Development' : 'SEO Optimization'}</li>
              <li>{isSoftware ? 'Mobile Apps' : 'Social Media Management'}</li>
              <li>{isSoftware ? 'Cloud Solutions' : 'Content Strategy'}</li>
              <li>{isSoftware ? 'API Integration' : 'PPC Advertising'}</li>
            </ul>
          </div>
          <div>
            <h4 className={`font-bold mb-4 ${headingColor}`}>Connect</h4>
            <ul className={`space-y-2 ${textColor} text-sm`}>
              <li>LinkedIn</li>
              <li>Twitter</li>
              <li>Instagram</li>
              <li>hello@ayaandigital.com</li>
            </ul>
          </div>
        </div>
        <div className={`mt-12 pt-8 border-t ${isSoftware ? 'border-white/10' : 'border-gray-200'} text-center text-xs ${textColor}`}>
          © {new Date().getFullYear()} Ayaan Digital Marketing. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;