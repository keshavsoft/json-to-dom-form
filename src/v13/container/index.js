import hookClick from "./click/index.js";

const containerFormMap = new WeakMap();

/** Registers the delegated click listener once per form container. */
export const hookContainer = ({ targetContainerId, form } = {}) => {
    if (typeof document === "undefined" || !targetContainerId || !form) return;

    const container = document.getElementById(targetContainerId);
    if (!container) return;

    const alreadyBound = containerFormMap.has(container);
    containerFormMap.set(container, form);
    if (alreadyBound) return;

    const getForm = () => containerFormMap.get(container);
    hookClick({ container, getForm });
};

export default hookContainer;
