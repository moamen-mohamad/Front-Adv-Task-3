/* fix fro deploay*/import Navbar from "../Navbar/Navbar";
import TopBanner from "../TopBanner/TopBanner";
import "./HeaderContent.css";

const HeaderContent = () => {
  const navLinks = [
    { name: "Home", url: "/" },
    { name: "About Us", url: "about" },
    { name: "Academics", url: "academics" },
    { name: "Admissions", url: "admissions" },
    { name: "Student Life", url: "student-life" },
    { name: "Contact", url: "contact-us" },
  ];

  return (
    <div className="header-content">
      <TopBanner />
      <Navbar links={navLinks} />
    </div>
  );
};

export default HeaderContent;
