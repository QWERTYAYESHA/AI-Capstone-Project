# Accessibility Playground - Notes

## Manual Components vs shadcn/ui

I built the Modal, Tabs, and Disclosure components manually using React and TypeScript before adding shadcn/ui.

### 1. Modal focus management

My manual Modal implementation explicitly manages focus with `useEffect`, `useRef`, and a global `keydown` listener. I manually implemented the Tab focus trap, Escape-to-close behavior, and returning focus to the element that opened the modal.

The shadcn Dialog uses the `@base-ui/react/dialog` primitive. This means the underlying accessible dialog primitive handles the complex interaction and focus-management behavior instead of requiring me to implement all of it manually.

### 2. Modal rendering and accessible structure

My Modal renders directly in its normal DOM location and uses a hard-coded `modal-title` ID.

The shadcn Dialog provides a Portal and separate DialogTitle/DialogDescription primitives. This gives the component a more reusable structure and avoids common DOM positioning and stacking problems. It also makes accessible dialog labeling easier to compose.

### 3. Tabs keyboard and state management

My Tabs implementation manually handles ArrowRight, ArrowLeft, Home, and End. It also manually changes focus using `document.querySelectorAll('[role="tab"]')`.

This works for the playground, but querying the entire document is less isolated because another component containing tabs could potentially be affected.

The shadcn Tabs component delegates the behavior to `@base-ui/react/tabs`. The primitive handles the tab interaction/state model and exposes features such as orientation and disabled states.

### 4. What I learned

The main difference is that my manual components implement the accessibility behavior explicitly, which helped me understand the ARIA patterns.

shadcn/ui does not hide the implementation behind a closed component library. Instead, its generated components compose accessible primitives and provide reusable styling and structure.

Reading the generated source showed me that accessibility includes more than adding ARIA attributes: focus management, keyboard behavior, DOM isolation, portals, state management, and reusable component APIs are also important.

## Conclusion

My manual implementation covers the core requirements, but shadcn/Base UI provides a more reusable and robust foundation for complex interactions. Building the components manually first made it easier to understand what the generated implementation is doing and what problems it solves.
