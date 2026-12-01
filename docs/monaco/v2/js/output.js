const CHANNEL_NAME = "monaco-v4-sync";

const renderTable = (data, columns) => {
    const table = new window.ks.jsonToDom.table.class.Table({
        data,
        columns,
        options: {
            search: { showLabel: true, showHelper: true, showInput: true },
            serial: true
        }
    });

    table.render({
        targetContainerId: "dom-render-container",
        type: "simpleSortable"
    });
};

const renderForm = (data, columns) => {

    const form = new window.ks.jsonToDom.form.class.Form({
        columns,
        options: formOptions,
        actions: {
            onSubmit: (businessObject) => {
                // Step 1: Form v13 supplies the values as a business object.
                const newRecord = { ...businessObject };

                // Step 2: Convert numeric form values to numbers for the table data.
                newRecord.quantity = Number(newRecord.quantity);
                newRecord.amount = Number(newRecord.amount);

                // Step 3: Add the new object to the shared application state.
                appState.data.push(newRecord);

                // Step 4: Repaint only the existing table body from the updated state.
                table.repaintBody({ data: appState.data });

                // Step 5: Show visible proof of the submitted object and updated count.
                document.getElementById("submit-result").textContent = JSON.stringify(newRecord, null, 2);
                updateStateCount();

                console.log("SUBMITTED BUSINESS OBJECT:", newRecord);
                console.log("UPDATED appState.data:", appState.data);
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
};

const start = () => {
    const channel = new BroadcastChannel(CHANNEL_NAME);
    channel.onmessage = (event) => {
        if (event.data?.type !== "update") return;
        console.log("event : ", event);

        renderTable(event.data?.data, event.data?.columns);
        renderForm(event.data?.data, event.data?.columns);
    };
    channel.postMessage({ type: "request" });
};

start();
