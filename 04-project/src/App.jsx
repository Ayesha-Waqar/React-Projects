import ImageSlider from "./Components/ImageSlider";

function App() {
  return (
    <>
      <ImageSlider apiUrl="https://nekos.best/api/v2/neko?amount=" limit={10} />
    </>
  );
}

export default App;
