import { Form } from "../../../src/index.js";
import { Table } from "json-to-dom-table";
import data from "./data.json" with { type: "json" };
import tableColumns from "./tableColumns.json" with { type: "json" };
import formColumns from "./formColumns.json" with { type: "json" };
import formOptions from "./formOptions.json" with { type: "json" };

const tableData = [...data];

const table = new Table({
    data: tableData,
    columns: tableColumns,
    options: {
        search: {
            showLabel: true,
            showHelper: true,
            showInput: true
        },
        serial: true
    }
});

table.render({
    targetContainerId: "table-container",
    type: "simpleSortable"
});

const form = new Form({
    columns: formColumns,
    options: formOptions,
    actions: {
        onSubmit: (businessObject) => {
            if (!businessObject || !businessObject.itemName) return;

            tableData.push(businessObject);
            table.repaintBody({ data: tableData });
        },
        onCancel: () => {
            console.log("Form cleared.");
        }
    }
});

form.render({
    targetContainerId: "form-container",
    type: "simple"
});
