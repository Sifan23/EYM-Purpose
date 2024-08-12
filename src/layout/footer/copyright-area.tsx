import Link from 'next/link';
import React from 'react';

const CopyrightArea = ({ wrapperClass, footerClass }: any) => {
  return (
    <div
      className={
        footerClass ? `footer__bottom ${footerClass}` : 'footer__bottom'
      }
      style={{ backgroundColor: '#EEC09F', height: '150px' }}
    >
      <div className='container'>
        <div className='row'>
          <div className='col-xxl-12'>
            <div
              className={
                wrapperClass
                  ? `footer__copyright flex justify-between items-center px-6 ${wrapperClass}`
                  : 'footer__copyright flex justify-between items-center px-6'
              }
              style={{marginTop: '4rem'}}
            >
              <div className="flex space-x-20"> {/* Increased spacing */}
              <Link href="https://www.instagram.com" className="text-[#374558] hover:text-white">
                  INSTAGRAM
                </Link>
                <Link href="https://www.facebook.com" className="text-[#374558] hover:text-white">
                  FACEBOOK
                </Link>
                <Link href="https://www.twitter.com" className="text-[#374558] hover:text-white">
                  X 
                </Link>
              </div>
              <p className="text-[#374558]" style={{fontSize: '18px'}}>© 2024 EYM Hubs, All Rights Reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CopyrightArea;
