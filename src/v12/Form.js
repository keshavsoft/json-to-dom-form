import buildForm from "json-renderers-build-form";

class Form {
    constructor({ data = [], columns = [], options = {}, actions = {} } = {}) {
        this.data = data;
        this.columns = columns;
        this.options = options;
        this.actions = actions;
        this.sortColumn = null;
        this.sortOrder = "none";
        this.state = data;
    }

    render({
        targetContainerId = "",
        type = "simple",
        appendPosition = "replace",
        autoHookEvents = true
    } = {}) {
        if (!targetContainerId) {
            console.warn("[json-to-dom-table v17] Missing targetContainerId in render().");
            return null;
        }

        this.sortColumn = null;
        this.sortOrder = "none";
        this.state = this.data;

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
        };

        return dom;
    };
};

export { Form };
export default Form;
