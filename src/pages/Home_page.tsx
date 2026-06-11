import AtAGlance from "../components/AtAGlance";
import Footer from "../components/Footer";
import { Home } from "../components/Home";
import Img_gallery from "../components/Img_gallery";
import Invest from "../components/Invest";
import Offer from "../components/Offer";
import Privileges from "../components/Privileges";



export const Home_page = () => {
  return (
    <div>
      <Home />
      <Img_gallery />
      <AtAGlance />
      <Invest/>
      <Offer />
      <Privileges />
    
      <Footer />
      
    </div>
  );
};
