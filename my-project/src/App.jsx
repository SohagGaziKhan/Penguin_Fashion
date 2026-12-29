import AllProducts from "./components/AllProducts";
import FastBox from "./components/FastBox";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Products from "./components/Products";
import Reviews from "./components/Reviews";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const App = () => {
  return (
    <div>
      <Navbar />
      <Header />
      <Products />
      <AllProducts />
      <FastBox />
      <Reviews />
      <Footer />
    </div>
  );
};

export default App;
