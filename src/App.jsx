import React from "react";
import Carousel from "./components/Carousel";
import Carousel2 from "./components/Carousel2";
import Footer from "./components/Footer";
import Header from "./components/Header";
import BlogSection from "./components/BlogSection";
import ContainerFluid from "./components/ContainerFluid";
import EditorsPick from "./components/EditorsPick";
import ProductCards from "./components/ProductCards";

function App() {
  return (
    <>
      <Header />
      <Carousel />
      <EditorsPick/>
      <ProductCards/>
      <Carousel2/>
      <ContainerFluid/>
      <BlogSection/>
      <Footer />
    </>
  );
}

export default App;