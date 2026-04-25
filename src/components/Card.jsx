import React from 'react';

const Card = ({ product }) => {



    return (
        <div className="">
            <div className="max-w-sm rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                    {product.category}
                </span>
                <h2 className="mt-2 text-xl font-bold text-gray-900">
                    {product.name}
                </h2>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed line-clamp-1">
                    {product.description}
                </p>
            </div>
        </div>
    );
};

export default Card;