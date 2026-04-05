import React from "react";
import Carousel from "./Carousel";
import BlogSection from "./BlogSection";
import ContainerFluid from "./ContainerFluid";
import EditorsPick from "./EditorsPick";
import ProductCards from "./ProductCards";

function HomePage() {
  return (
    <>
    
      <Carousel />
      <EditorsPick />
      <ProductCards/>
      <Carousel />
      <ContainerFluid/>
      <BlogSection />
      
    </>
  );
}

export default HomePage;