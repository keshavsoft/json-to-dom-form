// import hookClick from "./click/index.js";

// const containerFormMap = new WeakMap();

/** Registers the delegated click listener once per form container. */
export const hookContainer = ({ targetContainerId, form } = {}) => {
    if (typeof document === "undefined" || !targetContainerId || !form) return;

    const container = document.getElementById(targetContainerId);
    if (!container) return;

    container.addEventListener("click", (event) => {
        const target = event.target;
        const localId = target.id

        if (localId === "form-simple-submit-button-id") {
            const form = target.closest("form");
            console.log("Button was clicked!", form);
        };
    });
};

export default hookContainer;
