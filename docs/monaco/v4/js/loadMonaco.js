import * as monaco from 'monaco-editor';
import 'monaco-editor/esm/vs/language/json/monaco.contribution';

import EditorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker';
import JsonWorker from 'monaco-editor/esm/vs/language/json/json.worker?worker';

// Vite bundles these worker modules as local assets.
// Monaco creates a JSON worker for JSON language features and
// the editor worker for general editor services.
globalThis.MonacoEnvironment = {
    getWorker(_workerId, label) {
        if (label === 'json') {
            console.info('[Monaco V4] Creating JSON language worker');
            return new JsonWorker();
        }

        console.info('[Monaco V4] Creating editor worker:', label);
        return new EditorWorker();
    }
};

const startFunc = () => monaco;

export default startFunc;
