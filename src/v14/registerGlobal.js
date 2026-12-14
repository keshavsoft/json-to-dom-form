import meta from "./meta.js";

/** Registers the v13 Form entry on globalThis.ks.jsonToDom.form. */
export const registerGlobal = (Form) => {
    if (typeof globalThis === "undefined" || !Form) return;

    globalThis.ks ??= {};
    globalThis.ks.jsonToDom ??= {};
    globalThis.ks.jsonToDom.form ??= {};
    globalThis.ks.jsonToDom.form.class = { meta, Form };
};

export default registerGlobal;
