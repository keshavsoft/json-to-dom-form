import { control as identifyControl } from "dom-primitive-controller";
import { runInstructions } from "dom-primitive-engine";
import controlInstructions from "./controlInstructions.json" with { type: "json" };
import instructions from "./instructions.json" with { type: "json" };

/** Clears the editable controls and notifies the Form consumer. */
const onCancel = ({ event, container, form }) => {
    const matchElement = identifyControl(event, controlInstructions);
    if (!matchElement || !container.contains(matchElement)) return false;

    event.preventDefault();
    const targetForm = runInstructions(matchElement, instructions.findForm);
    if (!targetForm) return true;

    const controls = runInstructions(matchElement, instructions.findControls);
    controls?.forEach(control => {
        if (control.type === "checkbox" || control.type === "radio") {
            control.checked = false;
        } else if (control.tagName?.toLowerCase() === "select") {
            control.selectedIndex = -1;
        } else {
            control.value = "";
        }
    });

    form.actions.onCancel?.();
    return true;
};

export default onCancel;
