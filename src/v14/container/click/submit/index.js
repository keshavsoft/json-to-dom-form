import { control as identifyControl } from "dom-primitive-controller";
import controlInstructions from "./controlInstructions.json" with { type: "json" };

/** Extracts the form data into a business object and returns it to the consumer. */
const onSubmit = ({ event, container, form }) => {
    const matchElement = identifyControl(event, controlInstructions);
    if (!matchElement || !container.contains(matchElement)) return false;

    event.preventDefault();
    const targetForm = container.querySelector("form");
    if (!targetForm) return true;

    const businessObject = Object.fromEntries(new FormData(targetForm).entries());

    form.actions.onSubmit?.(businessObject);
    return true;
};

export default onSubmit;
