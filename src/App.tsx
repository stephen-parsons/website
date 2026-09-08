import Header from "./Header";
import Title from "./Title";
import About from "./About";
import Experience from "./Experience";
import Personal from "./Personal";

export default function App() {
  return (
    <>
      <Header />
      <main className="main-content">
        <Title />
        <About />
        <Experience />
        <Personal />
      </main>
    </>
  );
}
