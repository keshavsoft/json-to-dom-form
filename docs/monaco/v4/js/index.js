import startFunc from './monaco/index.js';
import headerStart from './header/index.js';

const CHANNEL_NAME = 'monaco-v4-sync';
const STORAGE_KEYS = {
    columns: 'monaco:v4:columns',
    data: 'monaco:v4:data'
};

const tryParseJson = (text) => {
    try {
        return { ok: true, value: JSON.parse(text) };
    } catch (error) {
        return { ok: false, value: null, error };
    }
};

const init = async () => {
    headerStart();

    const { editorLeft, editorRight } = await startFunc();
    const channel = new BroadcastChannel(CHANNEL_NAME);

    const publish = () => {
        const left = tryParseJson(editorLeft.getValue());
        const right = tryParseJson(editorRight.getValue());

        // Do not publish incomplete or invalid JSON while the user is typing.
        if (!left.ok || !right.ok) return;

        const message = {
            type: 'update',
            columns: left.value,
            data: right.value
        };

        try {
            localStorage.setItem(STORAGE_KEYS.columns, JSON.stringify(left.value));
            localStorage.setItem(STORAGE_KEYS.data, JSON.stringify(right.value));
            channel.postMessage(message);
        } catch (error) {
            console.error('[Monaco V4] Unable to publish editor contents:', error);
        }
    };

    channel.onmessage = (event) => {
        if (event.data?.type === 'request') publish();
    };

    publish();
    editorLeft.onDidChangeModelContent(publish);
    editorRight.onDidChangeModelContent(publish);
};

init().catch((error) => {
    console.error('[Monaco V4] Initialization failed:', error);
});
