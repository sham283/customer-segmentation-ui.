
import React from 'react';
import CustomerCards from './CustomerCards.jsx';

const RightContent = () => {
  return (
    <div className="h-full w-[60%] flex items-center justify-center px-6 py-8">
      <div className="h-[85%] w-full">
        <CustomerCards />
      </div>
    </div>
  );
};

export default RightContent;
