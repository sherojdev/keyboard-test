# Keyboard-Test

Keyboard-Test is a browser-based keyboard tester with separate on-screen layouts for Windows and Apple keyboards. Press keys on a physical keyboard to see which key events the browser receives and to help identify keys that may not be registering.

## Features

- Windows-style keyboard layout at `/`.
- Apple-style keyboard layout at `/AppleB`.
- Highlights matching on-screen keys when keyboard events are received.
- A **Re-Test** control clears the current highlights and key-code log so you can start another pass.
- Shows each received key code once per test in the terminal-style area and displays a time-based greeting.
- Includes FAQ guidance about browser keyboard limitations, troubleshooting, faulty-key causes, and keyboard ghosting.
- Responsive layouts for different screen sizes.

## How to use

1. Open the app in a modern desktop browser.
2. Choose the Windows or Apple layout using the navigation icons.
3. Press keys on the physical keyboard. A matching on-screen key should highlight when the browser reports it.
4. Use the **Re-Test** control to clear highlights and the key-code log before repeating the check.
5. If a key does not appear, try it again and consult the FAQ. Some keys and shortcuts are intercepted by the operating system or keyboard firmware before the browser can detect them.

This is a visual, browser-based check—not a hardware diagnostic. It cannot confirm electrical switch health, and it can only show events the browser receives. To check for ghosting, press combinations of keys and observe whether each is reported; results depend on the keyboard, operating system, and browser.

## Privacy and secrets

Keyboard events are handled in the browser by this frontend. The application source has no backend or account flow for collecting key presses. The app does not need API keys or credentials to run. The HTML currently loads fonts from Google Fonts and Adobe Fonts, so the browser may contact those providers to retrieve font assets.

Do not put passwords, API keys, tokens, or other credentials in source files or commit them to this repository. If future features introduce secrets, keep them in an appropriate untracked environment/configuration mechanism and document only variable names—not their values.

## Tech stack

- React 19 and TypeScript
- Vite
- Tailwind CSS 4 (through the Vite plugin)
- Ant Design (`antd`) and `@ant-design/icons`
- React Router
- Yarn for package management

## Getting started

### Prerequisites

- Node.js compatible with the Vite version used by this project
- Yarn

### Install and run

```bash
yarn install
yarn dev
```

Vite prints a local development URL in the terminal. Open that URL in your browser.

### Available scripts

| Command | Purpose |
| --- | --- |
| `yarn dev` | Start the Vite development server. |
| `yarn build` | Type-check with `tsc`, then create a production build with Vite. |
| `yarn preview` | Serve the built `dist` output locally. Run `yarn build` first. |
| `yarn lint` | Run ESLint. |

There is currently no test script configured in `package.json`.

## Routes

| Path | Page |
| --- | --- |
| `/` | Windows keyboard tester |
| `/AppleB` | Apple keyboard tester |

## Project structure

```text
.
├── public/                 # Favicons, touch icons, and web manifest
├── src/
│   ├── App.tsx             # Router and page routes
│   ├── main.tsx            # React application entry point
│   ├── components/         # Keyboard layouts, navigation, FAQ/footer, and UI pieces
│   ├── hooks/              # Keyboard highlighting/reset and terminal display behavior
│   ├── types/              # Keyboard layout data and greeting data
│   ├── App.css             # App-level styles
│   ├── Mac.css             # Apple-layout styles
│   └── index.css           # Global styles
├── index.html              # HTML shell and font links
├── package.json            # Dependencies and Yarn scripts
├── tsconfig.json           # TypeScript compiler options
├── vite.config.js          # Vite, React, and Tailwind plugin configuration
└── eslint.config.js        # ESLint configuration
```

The keyboard geometry and key-code mappings are defined in the Windows and Mac variety data files under `src/types/`. The corresponding keyboard components render those definitions and the hooks respond to keyboard events.

## Checks

Run `yarn lint` for ESLint and `yarn build` for TypeScript checking plus a production build. No automated test command is currently configured.

## License

See [LICENSE](./LICENSE).
