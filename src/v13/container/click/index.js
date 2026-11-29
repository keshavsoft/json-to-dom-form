import { bindEvents } from "dom-primitive-bindings";
import bindings from "./bindings.json" with { type: "json" };
import onCancel from "./cancel/index.js";
import onSubmit from "./submit/index.js";

const handlers = [onCancel, onSubmit];

/** Registers the container click listener and delegates control resolution to each action folder. */
const hookClick = ({ container, getForm }) => {
    const onClick = (event) => {
        const form = getForm();
        if (!form) return;
        for (const handler of handlers) {
            if (handler({ event, container, form })) break;
        }
    };

    bindEvents(container, bindings, { onClick });
};

export default hookClick;
