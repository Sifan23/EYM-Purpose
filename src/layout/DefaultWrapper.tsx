//@refresh
'use client';
import React, { useEffect } from 'react';
import { animationCreate } from '@/utils/utils';
import Footer from './footer/Footer';
import BacktoTop from '@/components/common/backToTop/BacktoTop';
if (typeof window !== 'undefined') {
  require('bootstrap/dist/js/bootstrap');
}
import { usePathname } from 'next/navigation';
import HeaderOne from './header/HeaderOne';
import HeaderTwo from './header/HeaderTwo';
import HeaderThere from './header/HeaderThere';
import HeaderFour from './header/HeaderFour';
import HeaderFive from './header/HeaderFive';
import FooterTwo from './footer/footerTwo';

interface WrapperProps {
  children: React.ReactNode;
}

const Wrapper: React.FC<WrapperProps> = ({ children }) => {
  const pathName = usePathname();
  useEffect(() => {
    setTimeout(() => {
      animationCreate();
    }, 200);
  }, []);

  return (
    <>
      <BacktoTop />
      {(() => {
        switch (pathName) {
          case '/':
            return <HeaderTwo />;
          case '/home-2':
            return <HeaderTwo />;
          case '/home-3':
            return <HeaderThere />;
          case '/instructor-details':
            return <HeaderFour />;
          case '/event-details':
            return <HeaderFour />;
          case '/error':
            return <HeaderFour />;
          case '/sign-in':
            return <HeaderFour />;
          case '/sign-up':
            return <HeaderTwo />;
          case '/forgot-password':
            return <HeaderFour />;
          case '/policy-privacy':
            return <HeaderFour />;
          case '/blog':
            return <HeaderTwo />;
          case '/price-plan':
            return <HeaderTwo />;
          case '/about-us':
              return <HeaderTwo />;
          case '/test':
              return <HeaderTwo />;
          case '/blog-detail-one':
              return <HeaderTwo />;
          case '/blog-detail-two':
                return <HeaderTwo />;
          case '/blog-detail-three':
                return <HeaderTwo />;
          case '/blog-detail-four':
                return <HeaderTwo />;
          case '/blog-detail-five':
                return <HeaderTwo />;
          case '/blog-detail-six':
                return <HeaderTwo />;
          case '/blog-detail-seven':
                return <HeaderTwo />;
          case '/blog-detail-eight':
                return <HeaderTwo />;
          case '/blog-detail-nine':
                return <HeaderTwo />;
          case '/blog-detail-ten':
                return <HeaderTwo />;
          case '/blog-detail-eleven':
                return <HeaderTwo />;
          case '/blog-detail-twelve':
                return <HeaderTwo />;
          default:
            return <HeaderFive />;
        }
      })()}
      {children}
      {(() => {
        switch (pathName) {
          default:
            return <Footer />;
          case '/home-2':
            return <FooterTwo />;
        }
      })()}
    </>
  );
};

export default Wrapper;
