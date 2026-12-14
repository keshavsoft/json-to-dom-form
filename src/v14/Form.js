import buildForm from "json-renderers-build-form";
import hookContainer from "./container/index.js";

class Form {
    constructor({ data = {}, columns = [], options = {}, actions = {} } = {}) {
        this.data = data;
        this.columns = columns;
        this.options = options;
        this.actions = actions;
    }

    render({
        targetContainerId = "",
        type = "simple",
        appendPosition = "replace",
        autoHookEvents = true
    } = {}) {
        if (!targetContainerId) {
            console.warn("[json-to-dom-form v13] Missing targetContainerId in render().");
            return null;
        }

        const dom = buildForm({
            type,
            data: this.data,
            columns: this.columns,
            options: this.options,
            targetHtmlId: targetContainerId,
            appendPosition,
            classToApply: ""
        });

        if (autoHookEvents) {
            hookContainer({ targetContainerId, form: this });
        };

        return dom;
    };
};

export { Form };
export default Form;
