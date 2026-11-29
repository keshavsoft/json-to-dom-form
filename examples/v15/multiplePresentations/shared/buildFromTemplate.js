import { buildSpecElement } from "https://keshavsoft.github.io/json-to-tag/dist/v13/min.js";

const replaceTokens = (value, record) => {
    if (Array.isArray(value)) return value.map(item => replaceTokens(item, record));
    if (value && typeof value === "object") {
        return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, replaceTokens(item, record)]));
    }
    if (typeof value !== "string") return value;
    return value.replace(/\{\{([^}]+)\}\}/g, (match, key) => {
        const result = record?.[key.trim()];
        return result === undefined || result === null ? "" : String(result);
    });
};

const buildFromTemplate = ({ template, record = {} } = {}) =>
    buildSpecElement({ inSpec: replaceTokens(template, record) });

export { buildFromTemplate };
