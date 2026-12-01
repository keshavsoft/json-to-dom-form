const CHANNEL_NAME = "monaco-v4-sync";

const start = () => {
    const channel = new BroadcastChannel(CHANNEL_NAME);
    channel.onmessage = (event) => {
        if (event.data?.type !== "update") return;
        console.log("event : ", event);


        // One array is the source of truth for both the Form callback and the Table.
        const appState = {
            data: event.data?.data
        };

        const table = new window.ks.jsonToDom.table.class.Table({
            data: appState.data,
            columns: event.data?.columns,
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
    channel.postMessage({ type: "request" });
};

start();
