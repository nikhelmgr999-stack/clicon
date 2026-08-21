import Nav from "./Nav";
import Hero from "./Hero";
import Deals from "./Deals";
import Product from "./Product";
import Category from "./Category";
import TopSell from "./TopSell";
import Footer from "./Footer";


export default function Home(){
  return(
    <>
    <Nav />
    <Hero />
    <Deals />
    <Category/>
    <Product/>
    <div className="container">
      <div className="row mt-5 g-2">
        <div className="col-6 p-0">
          <img className="w-100" src="Banner1.png" alt="" />
        </div>
        <div className="col-6 p-0">
          <img className="w-100" src="Banner.png" alt="" />
        </div>
      </div>
    </div>
    <TopSell />
    <Footer />
    </>
  );
}