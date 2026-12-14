import { Form } from "../../../docs/dist/v14/min.js";
// import { Table } from "https://keshavsoft.github.io/json-to-dom-table/dist/v21/min.js";
import initialData from "./data/data.json" with { type: "json" };
import columns from "./data/columns.json" with { type: "json" };
import formOptions from "./data/formOptions.json" with { type: "json" };

// One array is the source of truth for both the Form callback and the Table.
const appState = {
    data: [...initialData]
};

const table = new window.ks.jsonToDom.table.class.Table({
    data: appState.data,
    columns,
    options: {
    }
});

table.render({
    targetContainerId: "table-container",
    type: "simple"
});

const updateStateCount = () => {
    document.getElementById("record-count").textContent = appState.data.length;
};

const form = new Form({
    columns,
    options: formOptions,
    actions: {
        onSubmit: (businessObject) => {
            // Step 1: Form v13 supplies the values as a business object.
            const newRecord = { ...businessObject };
        },
        onCancel: () => {
            document.getElementById("submit-result").textContent = "Form reset.";
        }
    }
});

form.render({
    targetContainerId: "form-container",
    type: "simple"
});

updateStateCount();
