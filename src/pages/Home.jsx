import { Navbar, Main, Product, Footer } from "../components";

function Home() {
  return (
    <>
      {/* Injecting CSS directly into the document */}
      
      <Navbar />
      <Main />
      <Product />
      <Footer />
    </>
  );
}

export default Home;
