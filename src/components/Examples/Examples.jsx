import { useState } from "react";
import Section from "../Section/Section.jsx";
import TabButton from "../Tabs/TabButton.jsx";
import Tabs from "../Tabs/Tabs.jsx";
import { EXAMPLES } from "./../../data.js";

export default function Examples() {
  const [selectedTopic, setSelectedTopic] = useState();

  function handleClick(selectedButton) {
    // console.log(selectedTopic);
    setSelectedTopic(selectedButton);
    // console.log(selectedTopic);
  }

  var tabContent = !selectedTopic ? (
    <p>Please select a topic</p>
  ) : (
    <div id="tab-content">
      <h3>{EXAMPLES[selectedTopic]?.title}</h3>
      <p>{EXAMPLES[selectedTopic]?.description}</p>
      <pre>
        <code>{EXAMPLES[selectedTopic]?.code}</code>
      </pre>
    </div>
  );

  return (
    <Section id="examples" title="Examples">
      <Tabs
        buttons={
          <>
            <TabButton
              isSelected={selectedTopic === "components"}
              onClick={() => handleClick("components")}
            >
              Components
            </TabButton>
            <TabButton
              isSelected={selectedTopic === "jsx"}
              onClick={() => handleClick("jsx")}
            >
              JSX
            </TabButton>
            <TabButton
              isSelected={selectedTopic === "props"}
              onClick={() => handleClick("props")}
            >
              Props
            </TabButton>
            <TabButton
              isSelected={selectedTopic === "state"}
              onClick={() => handleClick("state")}
            >
              State
            </TabButton>
          </>
        }
      >
        {tabContent}
      </Tabs>

      {/* or */}
      {/* {!selectedTopic && <p>Please select a topic</p>} */}
      {/* {selectedTopic && (
            <div id="tab-content">
              <h3>{EXAMPLES[selectedTopic]?.title}</h3>
              <p>{EXAMPLES[selectedTopic]?.description}</p>
              <pre>
                <code>{EXAMPLES[selectedTopic]?.code}</code>
              </pre>
            </div>
          )} */}
    </Section>
  );
}
