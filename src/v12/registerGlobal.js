import meta from "./meta.js";

/**
 * Registers the `v17` table entry and active `build` alias on `globalThis.ks.jsonToDom.table`.
 */
export const registerGlobal = (Form) => {
    if (typeof globalThis === "undefined" || !Form) return;

    globalThis.ks ??= {};
    globalThis.ks.jsonToDom ??= {};
    globalThis.ks.jsonToDom.form ??= {};
    globalThis.ks.jsonToDom.form.class = { meta, Form };
};

export default registerGlobal;