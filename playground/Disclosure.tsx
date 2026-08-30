import { useState } from "react";

interface DisclosureProps {
  title: string;
  children: React.ReactNode;
}

export function Disclosure({
  title,
  children,
}: DisclosureProps) {
  const [isOpen, setIsOpen] = useState(false);

  const contentId = "disclosure-content";

  return (
    <div>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => setIsOpen((current) => !current)}
      >
        {title}
      </button>

      <div
        id={contentId}
        hidden={!isOpen}
      >
        {children}
      </div>
    </div>
  );
}