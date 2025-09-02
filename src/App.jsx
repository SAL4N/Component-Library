import { useState } from "react";
import "./index.css";
import Header from "./components/Header";
import Instruction from "./components/Instruction";
import Main from "./components/Main";
import Footer from "./components/Footer";
import Section from "./components/Section";
import Button from "./components/Button";

function App() {
  const [showInstructions, setShowInstructions] = useState(false);

  function toggleInstructions() {
    setShowInstructions((prev) => !prev);
  }

  function handleclick() {
    alert("Click");
  }

  return (
    <div className="app">
      <Header
        showInstructions={showInstructions}
        toggleInstructions={toggleInstructions}
      />
      <Instruction showInstructions={showInstructions} />
      <Main>
        <Section title="Variants">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="gradient">Gradient</Button>
          <Button variant="outline">Outline</Button>
        </Section>
        <Section title="Sizes">
          <Button size="large">Large</Button>
          <Button>Medium</Button>
          <Button size="small">Small</Button>
        </Section>
        <Section title="Button States">
          <Button isDisabled>Disabled</Button>
          <Button>Default</Button>
        </Section>
        <Section title="Full Width Button">
          <Button fullWidth>Full Width</Button>
        </Section>
        <Section title="With func">
          <Button size="large" onClick={handleclick}>
            Click
          </Button>
        </Section>
      </Main>
      <Footer />
    </div>
  );
}

export default App;
