import { Form } from "../../../src/index.js";
import columns from "./columns.json" with { type: "json" };
import options from "./options.json" with { type: "json" };

const form = new Form({
    columns,
    options,
    actions: {
        onSubmit: (businessObject) => {
            console.log("Submitted business object:", businessObject);
            document.getElementById("result").textContent = JSON.stringify(businessObject, null, 4);
        },
        onCancel: () => {
            console.log("Form values cleared.");
            document.getElementById("result").textContent = "Form values cleared.";
        }
    }
});

form.render({
    targetContainerId: "form-container",
    type: "simple"
});
