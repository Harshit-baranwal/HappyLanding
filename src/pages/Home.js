import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Schemes from "../components/Schemes";
import NoticeBoard from "../components/NoticeBoard";
import News from "../components/News";
import EnquiryForm from "../components/EnquiryForm";
import WhatsAppButton from "../components/WhatsAppButton";
import Footer from "../components/Footer";

function Home(){
 return(
  <>
   <Navbar/>
   <Hero/>
   <Schemes/>
   <NoticeBoard/>
   <News/>
   <EnquiryForm/>
   <WhatsAppButton/>
   <Footer/>
  </>
 )
}
export default Home;