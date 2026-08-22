\# AI Coding Workflow Comparison



\## Round 1: Vague Prompt



For Round 1, I used a deliberately vague prompt: “Build a settings form for this project.” The AI generated a Settings page with profile and preference controls, but several important behaviors were incomplete. During manual review, I found that changing the Light/Dark theme did not visibly change the application. I also entered valid profile data and clicked Save Settings multiple times without receiving visible confirmation feedback. These issues showed that the AI had interpreted the feature at a surface level rather than implementing and verifying the expected user behavior.



\## Round 2: Precise Prompt



For Round 2, I used a fresh session and a detailed prompt. I asked the AI to inspect the project first, plan before coding, follow specific validation and accessibility requirements, handle persistence and edge cases, write tests, and run verification commands. The prompt explicitly defined expected behavior for saving, resetting, theme switching, notification preferences, validation, localStorage persistence, and accessibility.



The difference was visible in both behavior and verification. Round 2 correctly validated empty and whitespace-only names and invalid emails, displayed save confirmation, applied Light/Dark themes immediately, persisted settings after refresh, restored saved values with Reset, and persisted the email notification preference.



\## Correctness and Edge Cases



Round 1 exposed missing behavior because the prompt did not define expected outcomes or edge cases. Round 2 handled the specified cases and was manually verified successfully. The most important AI mistake I caught was in Round 1: the theme controls existed, but selecting a theme did not actually change the application's visual theme.



\## Review Effort



Round 1 initially appeared faster because the prompt was short, but it required more manual investigation to discover missing behavior. Round 2 required more upfront specification and planning, but the verification loop produced a more reliable result and reduced uncertainty during review.



Automated verification for Round 2 reported 24 passed tests with 0 failures across 4 test files. The Vite production build also succeeded. No lint command was available in the project.



\## Conclusion



This comparison showed me that effective AI-assisted development is not simply asking AI to build a feature. Precise requirements, explicit edge cases, independent sessions, testing, and verification make the AI output easier to review and more reliable. I will use this explore-plan-code-test-review workflow for future capstone work.



