
import React from 'react';
import Navbar from './Navbar.jsx';
import LeftContent from './LeftContent.jsx';
import RightContent from './RightContent.jsx';

const Section1 = () => {
    return (
        <div className="h-screen w-full bg-white flex flex-col overflow-hidden">

            <Navbar />

            <div className="flex flex-1 min-h-0 w-full">
                <LeftContent />
                <RightContent />
            </div>

        </div>
    );
};

export default Section1;
