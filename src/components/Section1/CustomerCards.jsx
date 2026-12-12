
import React from 'react';

const customers = [
  {
    number: '01',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=85',
    title: 'Potential customers',
    description: 'People interested in financial services and banking products.',
    label: 'Potential',
    color: 'bg-blue-500'
  },
  {
    number: '02',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85',
    title: 'Prime customers',
    description: 'People who have access to bank services and are satisfied with current services.',
    label: 'Prime',
    color: 'bg-blue-500'
  },
  {
    number: '03',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=85',
    title: 'Unbanked customers',
    description: 'Customers from rural areas and low-income segments with no access to bank services.',
    label: 'Unbanked',
    color: 'bg-lime-400'
  }
];

const CustomerCards = () => {
  return (
    <div className="grid grid-cols-3 gap-4 w-full h-full">
      {customers.map((customer) => (
        <div
          key={customer.number}
          className="relative h-full min-h-[300px] overflow-hidden rounded-3xl bg-gray-800"
        >
          <img
            src={customer.image}
            alt={customer.title}
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/55"></div>

          <div className="relative z-10 flex h-full flex-col justify-between p-4 text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm font-bold text-black">
              {customer.number}
            </span>

            <div>
              <h3 className="mb-3 text-lg font-bold leading-tight">
                {customer.title}
              </h3>

              <p className="text-xs leading-relaxed text-gray-100">
                {customer.description}
              </p>

              <div className={`mt-5 inline-flex items-center gap-3 rounded-full ${customer.color} px-4 py-2 text-xs font-bold text-black`}>
                {customer.label}
                <span>↗</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CustomerCards;
