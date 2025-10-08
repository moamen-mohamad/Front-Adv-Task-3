import { Outlet } from "react-router-dom";
import "./App.css";
import Footer from "./components/Footer/Footer";
import HeaderContent from "./components/HeaderContent/HeaderContent";
function App() {
  return (
    <div className="my-root">
      <HeaderContent />
      <Outlet />
      <Footer />
    </div>
  );
}

export default App;
