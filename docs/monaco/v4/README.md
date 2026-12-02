# Monaco V4 — Two JSON Editors with Web Workers

This project is a V4 implementation based on the supplied `docs/monaco/v2` source. It keeps the two-editor layout:

- **Left editor:** `data/columns.json`
- **Right editor:** `data/data.json`

The two editors use one Monaco library instance, but each has its own JSON model. Monaco's JSON language features run through a Web Worker configured by Vite.

## 1. What you need

Install:

- **Node.js 18 or newer** (Node.js 20 LTS is a good choice).
- **npm**, which is included with Node.js.
- A modern browser such as Chrome or Firefox.

Check that Node.js and npm are available. Open a terminal and run:

```bash
node --version
npm --version
```

## 2. Open the project folder

1. Download and extract `monaco-v4.zip`.
2. Open the extracted `v4` folder in VS Code.
3. Open the VS Code terminal: **Terminal → New Terminal**.
4. Confirm that the terminal is inside the folder containing `package.json`.

The folder should contain at least:

```text
v4/
├── data/
│   ├── columns.json
│   └── data.json
├── js/
│   ├── loadMonaco.js
│   ├── index.js
│   └── monaco/
├── index.html
├── output.html
├── package.json
└── vite.config.js
```

## 3. Install dependencies (first run only)

In the terminal, run:

```bash
npm install
```

This installs the dependencies listed in `package.json`, including Monaco Editor and Vite. It creates `node_modules/` and a lock file. You normally only need to do this once, or again after dependencies change.

## 4. Start the application

Run:

```bash
npm run dev
```

Vite prints a local address, usually:

```text
http://localhost:5173/
```

Open the exact address shown in your terminal. You should see the two JSON editors side by side.

Keep the terminal running while you use the application. To stop the development server, press **Ctrl+C** in that terminal.

## 5. Try the two editors and output page

1. The left editor loads `data/columns.json`.
2. The right editor loads `data/data.json`.
3. Edit either JSON document. Monaco provides JSON editing features, including syntax diagnostics.
4. When both documents contain valid JSON, V4 saves their values to `localStorage` and broadcasts an update to the output page.
5. Select **render** in the top navigation to open `output.html` in another tab. The output page requests the latest editor contents and renders the form.

If either editor contains invalid or incomplete JSON, V4 deliberately does not publish that edit. Finish correcting the JSON and the next valid update will be published.

## 6. What is the Web Worker in this project?

A Web Worker is JavaScript that the browser runs away from the page's main thread. It lets work such as language processing happen without doing all of that work on the thread responsible for drawing the page and handling clicks and typing.

In `js/loadMonaco.js`, V4 registers `MonacoEnvironment.getWorker()` and routes:

- The `json` language label to Monaco's JSON worker.
- Other worker requests to Monaco's general editor worker.

Vite processes the `?worker` imports and emits worker files as part of the local application build. You do not need to create a worker manually for each editor. The two editors share the Monaco runtime and its worker infrastructure.

To observe worker creation, open browser Developer Tools (**F12 → Console**) before using the editors. V4 logs when it creates the JSON worker and the general editor worker. The browser may create workers only when the relevant Monaco feature first needs them.

## 7. Create a production build

When the development version is working, run:

```bash
npm run build
```

Vite writes the production files into `dist/`.

To test that production build locally, run:

```bash
npm run preview
```

Open the preview URL printed by Vite. This is a local preview of the built application, not the development server.

## 8. Important project files

| File | Purpose |
|---|---|
| `index.html` | Page layout containing the two editor containers |
| `data/columns.json` | Initial JSON for the left editor |
| `data/data.json` | Initial JSON for the right editor |
| `js/loadMonaco.js` | Imports Monaco and configures its workers |
| `js/monaco/left/index.js` | Creates the left editor and its JSON model |
| `js/monaco/right/index.js` | Creates the right editor and its JSON model |
| `js/monaco/index.js` | Initializes Monaco and both editors |
| `js/index.js` | Coordinates initialization, validation, storage and editor updates |
| `output.html` / `js/output.js` | Displays the rendered output and listens for updates |
| `vite.config.js` | Configures Vite's worker output and build |
| `package.json` | Lists dependencies and run/build commands |

## 9. Troubleshooting

**`npm` or `node` is not recognized**

Install Node.js, close and reopen the terminal, then retry `node --version` and `npm --version`.

**`vite: not found` or a missing-package error**

Make sure the terminal is in the `v4` folder and run `npm install` again.

**The page does not open at the expected address**

Use the exact URL printed by `npm run dev`. If port 5173 is busy, Vite may select another port.

**The editors are blank or the browser reports a worker/module error**

Check the browser Console and terminal output. Confirm `npm install` completed successfully, then stop and restart the dev server. Do not open `index.html` directly as a `file://` URL; run it through Vite.

**The output page does not update**

Keep the editor page and output page on the same Vite origin. Check that both JSON documents are valid. Review the browser Console for errors from the renderer or its external dependencies.

## 10. Dependencies and offline note

Monaco Editor is installed through npm and its worker assets are bundled by Vite. However, this V4 project still references some non-Monaco resources from external URLs (including Bootstrap, `json-to-dom`, and `dom-primitive-bindings`). Therefore, **V4 is not yet a fully offline application**. Those remaining external dependencies would need to be packaged locally in a later step.

## 11. Useful commands

```bash
npm install       # Install project dependencies
npm run dev       # Start local development server
npm run build     # Create production files in dist/
npm run preview   # Preview the production build locally
```
