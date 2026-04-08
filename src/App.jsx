import { Routes, Route } from "react-router-dom";
import ServicesPageNav from "./components/Navbar/ServicesPageNav";
import ServicesPageAbout from "./components/About/ServicesPageAbout";
import ServicesPageMain from "./components/Main/ServicesPageMain";
import ServicesPageServices from "./components/Services/ServicesPageServices";
import ServicesPageCareer from "./components/Career/ServicesPageCareer";
import ServicesPageContact from "./components/Contact/ServicesPageContact";
import ServicesPageBlogs from "./components/Blogs/ServicesPageBlogs";
import ServicesPageCasestudies from "./components/CaseStudies/ServicesPageCasestudies.jsx";




function App() {
  return (
    <>
      <ServicesPageNav />

      <Routes>
        <Route path="/" element={<ServicesPageMain />} />

        <Route path="/case-studies" element={<ServicesPageCasestudies />} />
        <Route path="/about" element={<ServicesPageAbout />} />
        
        <Route path="/services" element={<ServicesPageServices />} />
        <Route path="/career" element={<ServicesPageCareer />} />
        <Route path="/blogs" element={<ServicesPageBlogs />} />
        <Route path="/contact" element={<ServicesPageContact />} />
      </Routes> 
    </>
  );
}

export default App;





