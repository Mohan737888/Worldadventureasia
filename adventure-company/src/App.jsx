import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

/* Route-level lazy loading — each page is a separate JS chunk.
   Non-home pages are not downloaded until the user navigates there. */
const Home     = lazy(() => import("./pages/Home"));
const About    = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const Products = lazy(() => import("./pages/Products"));
const Projects = lazy(() => import("./pages/Projects"));
const Contact  = lazy(() => import("./pages/Contact"));

/* Minimal page skeleton shown while a lazy chunk loads */
function PageSkeleton() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--color-bg-deep)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      aria-busy="true"
      aria-label="Loading page"
    >
      <div
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          border: "3px solid rgba(255,122,0,0.15)",
          borderTopColor: "var(--color-orange)",
          animation: "spin 0.7s linear infinite",
        }}
      />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <Suspense fallback={<PageSkeleton />}>
        <Routes>
          <Route path="/"         element={<Home />}     />
          <Route path="/about"    element={<About />}    />
          <Route path="/services" element={<Services />} />
          <Route path="/products" element={<Products />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact"  element={<Contact />}  />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;