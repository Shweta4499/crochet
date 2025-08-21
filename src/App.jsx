import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Process from "./components/Process";
import SemiCircularProducts from "./components/Product";
import CategoryMenu from "./components/CategoryMenu";
import CategoryPage from "./pages/CategoryPage";
import { Contact } from "lucide-react";
import ContactPage from "./components/Contact";
import Footer from "./components/Footer";
export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-pastelBeige font-body">
        <Navbar />
        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <main className="pt-0">
                <Hero />
                <About/>
                <Process />
                <SemiCircularProducts />
                <section id="category-menu">
                  <CategoryMenu />
                </section>
                <ContactPage/>
                <Footer/>
              </main>
            }
          />

          {/* Category Page */}
          <Route path="/category/:categoryName" element={<CategoryPage />} />
        </Routes>
      </div>
    </Router>
  );
}
