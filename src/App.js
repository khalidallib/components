import Header from "./components/Header";
import Banner from "./components/Banner";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";

import image1 from "./media/apple.png";
import image2 from "./media/microsoft.png";
import image3 from "./media/meta.png";
import image4 from "./media/nvidia.png";


function App() {

  const myImages = [image1, image2, image3, image4];

  return (
    <>
    <Header />
    <Banner 
      title="Big Tech Companies"
      text="Gallery of big tech companies in the world"
      priBtn="Primary"
      secBtn="Secondary"
    />

    <Gallery images={myImages} />
    <Footer />
    </>
  );
}

export default App;
