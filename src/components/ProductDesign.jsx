// components/ProductDesign.jsx
import React from "react";
import { useParams } from "react-router-dom";

const ProductDesign = ({ products }) => {
  const { id, subId } = useParams();

  // Find the main product
  const mainProduct = products.find(p => p.id.toString() === id);

  if (!mainProduct) return <h2 className="text-center text-2xl py-20">Product Not Found</h2>;

  let item = mainProduct;
  let isSubService = false;

  // If subId exists, find the sub-service
  if (subId && mainProduct.subServices && mainProduct.subServices.length > 0) {
    const subService = mainProduct.subServices.find(s => s.id === subId);
    if (subService) {
      item = { ...subService };
      isSubService = true;
      // Inherit some properties from parent if not defined in sub-service
      if (!item.buttons && mainProduct.buttons) {
        item.buttons = mainProduct.buttons;
      }
      if (!item.capabilitiesHeading && mainProduct.capabilitiesHeading) {
        item.capabilitiesHeading = mainProduct.capabilitiesHeading;
      }
      if (!item.capabilitiesText && mainProduct.capabilitiesText) {
        item.capabilitiesText = mainProduct.capabilitiesText;
      }
    } else {
      return <h2 className="text-center text-2xl py-20">Sub-service Not Found</h2>;
    }
  }

  const formatDescription = (description) => {
    if (!description) return null;
    return description.split(". ").map((sentence, index, array) => (
      <span key={index}>
        {sentence}
        {index < array.length - 1 ? "." : ""}
        {index < array.length - 1 && <br />}
      </span>
    ));
  };

  // Format capabilities text
  const formatCapabilities = (text) => {
    if (!text) return null;
    return text.split("\n").map((point, index) => (
      <div 
        key={index} 
        className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200"
      >
        <span className="w-2 h-2 bg-[#FF6333] rounded-full mt-2 flex-shrink-0"></span>
        <span className="text-gray-700 font-medium">{point}</span>
      </div>
    ));
  };

  return (
    <div className="w-full bg-gradient-to-br from-[#F6F7F9] to-[#EDEEF1] py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* IMAGE SECTION - Left Side */}
          <div className="w-full lg:w-2/5">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-[#FF6333]/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-96 object-cover rounded-2xl shadow-lg group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          {/* CONTENT SECTION - Right Side */}
          <div className="w-full lg:w-3/5">
            {/* MAIN HEADING */}
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {item.title.split(' ').map((word, index, array) => {
                const isLastWord = index === array.length - 1;
                const shouldBreak = index === Math.floor(array.length / 2) - 1;
                
                return (
                  <span key={index}>
                    {index === 0 || index === array.length - 1 ? (
                      <span className="text-[#FF6333]">{word}</span>
                    ) : (
                      word
                    )}
                    {shouldBreak && !isLastWord ? <br /> : " "}
                  </span>
                );
              })}
            </h1>

            {/* MAIN DESCRIPTION */}
            <div className="text-gray-700 text-lg leading-relaxed mb-8">
              {formatDescription(item.description || item.text)}
            </div>

            {/* BUTTONS */}
            {item.buttons && (
              <div className="flex flex-wrap gap-4 mb-8">
                <a
                  href={item.buttons.email}
                  className="px-8 py-3 bg-gradient-to-r from-[#FF6333] to-[#e55a2f] text-white font-bold rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
                >
                  <span>📧</span>
                  Contact Now
                </a>
                <a
                  href={item.buttons.brochure}
                  className="px-8 py-3 border-2 border-[#FF6333] text-[#FF6333] font-bold rounded-lg hover:bg-[#FF6333] hover:text-white transition-all duration-300 flex items-center gap-2 hover:scale-105"
                  download
                >
                  <span>📥</span>
                  Download Brochure
                </a>
              </div>
            )}

            {/* SUB HEADING AND PARAGRAPH SECTION - Only for sub-services */}
            {isSubService && item.subHeading && (
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  {item.subHeading}
                </h3>
                {item.subText && (
                  <p className="text-gray-700 text-lg leading-relaxed">
                    {item.subText}
                  </p>
                )}
              </div>
            )}

            {/* CAPABILITIES SECTION */}
            {item.capabilitiesHeading && item.capabilitiesText && (
              <div className="mt-8 bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                  <span className="w-3 h-8 bg-[#FF6333] rounded-full"></span>
                  {item.capabilitiesHeading}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {formatCapabilities(item.capabilitiesText)}
                </div>
              </div>
            )}

            {/* ADDITIONAL CONTENT FOR SUB-SERVICES */}
            {isSubService && (
              <div className="mt-6 p-6 bg-gradient-to-r from-[#FF6333]/5 to-[#FF6333]/10 rounded-xl border border-[#FF6333]/20">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Part of Our {mainProduct.title} Family
                </h3>
                <p className="text-gray-700">
                  This product is part of our comprehensive {mainProduct.title.toLowerCase()} solutions. 
                  Explore our full range of {mainProduct.title.toLowerCase()} capabilities to find the perfect solution for your needs.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDesign;