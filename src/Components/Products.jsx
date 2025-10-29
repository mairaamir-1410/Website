import React from 'react';
import data from "../data/Products.json";

import Product1 from "../assets/Product1.avif";
import Product2 from "../assets/Product2.avif";
import Product3 from "../assets/Product3.avif";
import Product4 from "../assets/Product4.avif";
import Product5 from "../assets/Product5.avif";
import Product6 from "../assets/Product6.avif";

function Products() {
  return (
    <div className="bg-white p-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((item, index) => {
     
          const images = [Product1, Product2, Product3, Product4, Product5, Product6];
          const imageSrc = images[index % images.length];

          return (
            <div key={index} className="border border-white rounded-2xl overflow-hidden">
              <img
                className="w-full h-auto"
                src={imageSrc}
                alt={item.name}
              />
              <div className="p-4">
                <div className="flex justify-between items-center">
                  <h1 className="text-2xl font-bold text-amber-950">{item.name}</h1>
                  <button className="bg-amber-950 text-white px-3 py-1 font-light rounded-xl">
                    {item.status}
                  </button>
                </div>
                <h2 className="text-xl pb-1 text-amber-950 font-medium">{item.price} PKR</h2>
                <p className="text-amber-950 text-medium pb-4">{item.description}</p>
                <button className="border border-amber-950 w-full rounded-2xl text-black hover:bg-amber-950 hover:text-white">
                  Add To Cart
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Products;