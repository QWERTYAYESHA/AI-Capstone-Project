import { useState } from "react";
import { Modal } from "./Modal";
import { Tabs } from "./Tabs";
import { Disclosure } from "./Disclosure";

export function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main>
      <h1>Accessibility Playground</h1>

      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
      >
        Open Modal
      </button>

      <Modal
        isOpen={isModalOpen}
        title="Example Modal"
        onClose={() => setIsModalOpen(false)}
      >
        <p>
          This is a manually built accessible modal dialog.
        </p>
      </Modal>

      <section>
        <h2>Tabs Example</h2>

        <Tabs
          tabs={[
            {
              id: "one",
              label: "Tab One",
              content: "Content for the first tab.",
            },
            {
              id: "two",
              label: "Tab Two",
              content: "Content for the second tab.",
            },
            {
              id: "three",
              label: "Tab Three",
              content: "Content for the third tab.",
            },
          ]}
        />
      </section>

      <section>
        <h2>Disclosure Example</h2>

        <Disclosure title="Show more information">
          <p>
            This content can be shown or hidden using the disclosure button.
          </p>
        </Disclosure>
      </section>
    </main>
  );
}