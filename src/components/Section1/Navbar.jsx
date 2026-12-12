import React from 'react';

const Navbar = () => {
    return (
        <div className="w-full flex items-center justify-between px-14 py-8">
            <h4 className="bg-black text-white uppercase px-7 py-2 rounded-full text-sm">
                Target Audience
            </h4>

            <button className="bg-gray-200 px-7 py-2 rounded-full uppercase text-sm">
                Digital Banking Platform
            </button>
        </div>
    );
};

export default Navbar;