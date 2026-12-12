
import React from 'react';
import HeroText from './HeroText.jsx';

const LeftContent = () => {
  return (
    <div className="h-full w-[40%] flex flex-col justify-between px-10 py-12">

      <HeroText />

      <div className="text-8xl text-black">
        ↗
      </div>

    </div>
  );
};

export default LeftContent;
