# Form + Table integration sample

This sample renders `json-to-dom-form` and `json-to-dom-table` side by side.

## Flow

1. The table renders the initial records from `data.json`.
2. The form collects an item.
3. Clicking **Save** invokes the Form `onSubmit` callback with the business object.
4. The callback appends that object to the shared table data and calls `table.repaintBody({ data: tableData })`.
5. The table updates only its existing `tbody`; the table container and search/header UI are retained.

## Packages

The sample imports the local Form source and the installed `json-to-dom-table` package. Make the new `json-to-dom-table` v21 package available to this example (for example, through a local workspace/link) before serving the page with a JavaScript development server.
