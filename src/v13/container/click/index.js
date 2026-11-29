import { bindEvents } from "dom-primitive-bindings";
import bindings from "./bindings.json" with { type: "json" };
import onCancel from "./cancel/index.js";
import onSubmit from "./submit/index.js";

const hookClick = ({ container, getForm }) => {
    const onClick = (event) => {
        console.log("FORM CLICK RECEIVED:", event.target);

        const form = getForm();
        if (!form) {
            console.log("FORM INSTANCE NOT FOUND");
            return;
        }

        const cancelResult = onCancel({ event, container, form });
        console.log("CANCEL RESULT:", cancelResult);

        if (cancelResult) return;

        const submitResult = onSubmit({ event, container, form });
        console.log("SUBMIT RESULT:", submitResult);
    };

    bindEvents(container, bindings, { onClick });
};

export default hookClick;