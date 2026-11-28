import columns from "./columns.json" with { type: "json" };
import data from "./data.json" with { type: "json" };

const start = () => {
    try {
        const FormClass = window.ks.jsonToDom.form.class.Form;
        if (!FormClass) {
            console.error("Table class not found on window.ks");
            return;
        }

        // Table 1: Data & options in constructor; type & container in render()
        const form1 = new FormClass({
            data,
            columns
        });

        form1.render({
            targetContainerId: "table-container-1",
            type: "simple"
        });
        console.log("Table 1 (v10) rendered:", table1);


    } catch (err) {
        console.error("Error rendering v10 tables:", err);
    }
};

start();
