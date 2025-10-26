;

import Experiences from "../../componets/Experiences";
import Hero from "../../componets/Hero";
import Metarial from "../../componets/Metarial";
import Review from "../../componets/Review";
import Whychose from "../../componets/Whychose";
import Product from "../Shop/Product";
const Home = () => {
  return (
 <div>
  <Hero/>
  <Whychose/>
  <Product hadline = "Best Selling Product"/>
  <Experiences/>
  <Metarial/>
  <Review/>
 </div>
  );
};

export default Home;
