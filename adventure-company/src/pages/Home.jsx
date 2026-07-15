import PageMeta from "../components/PageMeta";
import Home from "../components/Home";

export default function HomePage() {
  return (
    <>
      <PageMeta
        title="World-Class Adventure Parks"
        description="Zipline Asia designs and builds Zip Lines, Rope Courses, Climbing Walls and Adventure Parks across India with international safety standards. Trusted by resorts, schools and tourism destinations."
        canonical="https://zipline-asia.com/"
      />
      <main id="main-content">
        <Home />
      </main>
    </>
  );
}