import React from "react";

const products = [
  {
    id: 1,
    category: "Graphic Design",
    title: "English Department",
    price: 6.48,
    oldPrice: 6.48,
    image: "https://picsum.photos/400/500?random=1",
  },
  {
    id: 2,
    category: "Graphic Design",
    title: "English Department",
    price: 6.48,
    oldPrice: 16.48,
    image: "https://picsum.photos/400/500?random=2",
  },
  {
    id: 3,
    category: "Graphic Design",
    title: "English Department",
    price: 6.48,
    oldPrice: 16.48,
    image: "https://picsum.photos/400/500?random=3",
  },
  {
    id: 4,
    category: "Graphic Design",
    title: "English Department",
    price: 6.48,
    oldPrice: 16.48,
    image: "https://picsum.photos/400/500?random=4",
  },
  {
    id: 5,
    category: "Graphic Design",
    title: "English Department",
    price: 6.48,
    oldPrice: 16.48,
    image: "https://picsum.photos/400/500?random=5",
  },
  {
    id: 6,
    category: "Graphic Design",
    title: "English Department",
    price: 6.48,
    oldPrice: 16.48,
    image: "https://picsum.photos/400/500?random=6",
  },
  {
    id: 7,
    category: "Graphic Design",
    title: "English Department",
    price: 6.48,
    oldPrice: 16.48,
    image: "https://picsum.photos/400/500?random=7",
  },
  {
    id: 8,
    category: "Graphic Design",
    title: "English Department",
    price: 6.48,
    oldPrice: 16.48,
    image: "https://picsum.photos/400/500?random=8",
  },
];

function ProductCards() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[20px] text-[#737373] font-normal">
            Featured Products
          </p>
          <h2 className="text-[24px] font-bold text-[#252B42] mt-2">
            BESTSELLER PRODUCTS
          </h2>
          <p className="text-sm font-normal text-[#737373] mt-3">
            Problems trying to resolve the conflict between
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white overflow-hidden group"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-[280px] object-cover group-hover:scale-105 transition"
                />
              </div>

              {/* Content */}
              <div className="p-4 text-center space-y-2">
                
                <h3 className="text-sm font-bold text-[#252B42]">
                  {product.category}
                </h3>
                <p className="text-xs text-[#737373] font-semibold">
                  {product.title}
                </p>
                <div className="flex justify-center gap-2 text-sm font-semibold">
                  <span className="text-[#BDBDBD] line-through">
                    ${product.oldPrice.toFixed(2)}
                  </span>
                  <span className="text-[#23856D]">
                    ${product.price.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ProductCards;