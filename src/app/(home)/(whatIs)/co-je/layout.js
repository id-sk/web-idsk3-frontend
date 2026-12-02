'use client';

import { usePathname } from 'next/navigation';
import { scrollToTop } from '@/utils/scroll.js';
import ButtonCustom from '@/app/(home)/_components/button/buttonCustom';
import SvgArrowUp from '@/app/(home)/_components/icons/SvgArrowUp';


const WhatIsLayout = ({ children }) => {
  return (
    <div className="flex flex-1 w-full max-w-[1120px] mx-auto px-4 sm:px-8 min-[1160px]:px-0">
      <main id="main-content" className="flex-1 min-w-0 pl-0 py-8">
        <div className="relative h-auto">{children}</div>
        <ButtonCustom
          variant="tertiary"
          status="basic"
          iconRight={<SvgArrowUp />}
          onClick={scrollToTop}
          className=" mt-8"
        >
          Naspäť hore
        </ButtonCustom>
      </main>
    </div>
  );
};

export default WhatIsLayout;