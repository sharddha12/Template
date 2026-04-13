import Navbar from "./component/Navbar";
import Footer from "./component/footer";

export default function HomePage() {
  return (
    <div>
      <Navbar />

      <h1 className="text-3xl text-center mt-10">
        Welcome to My Website 🚀
      </h1>

      <Footer />
    </div>
  );
}