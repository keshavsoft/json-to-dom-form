import defaultColumns from "../data/columns.json" with { type: "json" };
import defaultData from "../data/data.json" with { type: "json" };

const CHANNEL_NAME = "monaco-v4-sync";
const STORAGE_KEYS = {
    columns: "monaco:v4:columns",
    data: "monaco:v4:data"
};

const readStoredJson = (key, fallback) => {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
};

const renderForm = (columns, data) => {
    try {
        // Render the form.simple container from the supplied columns.
        window.ks.jsonRenderers.build.form.render({
            type: "simple",
            data,
            columns,
            targetHtmlId: "dom-render-container",
            classToApply: "",
            appendPosition: "replace"
        });
    } catch (err) {
        console.error("Error in form.simple:", err);
    }
};

const start = () => {
    let currentColumns = readStoredJson(STORAGE_KEYS.columns, defaultColumns);
    let currentData = readStoredJson(STORAGE_KEYS.data, defaultData);

    renderForm(currentColumns, currentData);

    const channel = new BroadcastChannel(CHANNEL_NAME);
    channel.onmessage = (event) => {
        if (event.data?.type !== "update") return;
        currentColumns = event.data.columns ?? currentColumns;
        currentData = event.data.data ?? currentData;
        renderForm(currentColumns, currentData);
    };
    channel.postMessage({ type: "request" });

    window.addEventListener("storage", (event) => {
        if (event.key !== STORAGE_KEYS.columns && event.key !== STORAGE_KEYS.data) return;
        currentColumns = readStoredJson(STORAGE_KEYS.columns, currentColumns);
        currentData = readStoredJson(STORAGE_KEYS.data, currentData);
        renderForm(currentColumns, currentData);
    });
};

start();
