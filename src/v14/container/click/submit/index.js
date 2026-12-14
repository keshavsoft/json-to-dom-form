import { control as identifyControl } from "dom-primitive-controller";
import { runInstructions } from "dom-primitive-engine";
import controlInstructions from "./controlInstructions.json" with { type: "json" };
import instructions from "./instructions.json" with { type: "json" };

/** Extracts the form controls into a business object and returns it to the consumer. */
const onSubmit = ({ event, container, form }) => {
    const matchElement = identifyControl(event, controlInstructions);
    if (!matchElement || !container.contains(matchElement)) return false;

    event.preventDefault();
    const businessObject = runInstructions(matchElement, instructions.findControls);

    form.actions.onSubmit?.(businessObject ?? {});
    return true;
};

export default onSubmit;
