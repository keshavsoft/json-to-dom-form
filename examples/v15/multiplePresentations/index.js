import { Form } from "../../../docs/dist/v13/min.js";
import { Table } from "https://keshavsoft.github.io/json-to-dom-table/dist/v21/min.js";
import data from "./data/data.json" with { type: "json" };
import columns from "./data/columns.json" with { type: "json" };
import formOptions from "./data/formOptions.json" with { type: "json" };

import renderCards from "./presentations/cards.js";
import renderUnorderedList from "./presentations/unorderedList.js";
import renderOrderedList from "./presentations/orderedList.js";
import renderSelect from "./presentations/select.js";
import renderDatalist from "./presentations/datalist.js";
import renderAccordion from "./presentations/accordion.js";
import renderMenu from "./presentations/menu.js";
import renderTabs from "./presentations/tabs.js";
import renderTree from "./presentations/tree.js";
import renderDescriptionList from "./presentations/descriptionList.js";
import renderListDetail from "./presentations/listDetail.js";
import renderBadges from "./presentations/badges.js";
import renderCarousel from "./presentations/carousel.js";
import renderProgress from "./presentations/progress.js";
import renderDialog from "./presentations/dialog.js";
import renderDisclosure from "./presentations/disclosure.js";
import renderBreadcrumb from "./presentations/breadcrumb.js";

const appState = { data: [...data], table: null };

const showBusinessObject = record => {
    document.getElementById("selected-record").textContent = JSON.stringify(record, null, 2);
};

const renderOtherPresentations = () => {
    const renderers = [
        ["cards-container", renderCards], ["unordered-list-container", renderUnorderedList],
        ["ordered-list-container", renderOrderedList], ["select-container", renderSelect],
        ["datalist-container", renderDatalist], ["accordion-container", renderAccordion],
        ["menu-container", renderMenu], ["tabs-container", renderTabs], ["tree-container", renderTree],
        ["description-list-container", renderDescriptionList], ["list-detail-container", renderListDetail], ["badges-container", renderBadges],
        ["carousel-container", renderCarousel], ["progress-container", renderProgress],
        ["dialog-container", renderDialog], ["disclosure-container", renderDisclosure],
        ["breadcrumb-container", renderBreadcrumb]
    ];
    renderers.forEach(([id, renderer]) => {
        const container = document.getElementById(id);
        renderer({ container, data: appState.data, onSelect: showBusinessObject });
    });
};

const renderTable = () => {
    appState.table = new Table({
        data: appState.data,
        columns,
        options: { search: { showLabel: true, showHelper: true, showInput: true }, serial: true }
    });
    appState.table.render({ targetContainerId: "table-container", type: "simpleSortable" });
};

const renderForm = () => {
    const form = new Form({
        columns,
        options: formOptions,
        actions: {
            onSubmit: (businessObject) => {
                const newRecord = { ...businessObject };

                newRecord.quantity = Number(newRecord.quantity);
                newRecord.amount = Number(newRecord.amount);

                appState.data.push(newRecord);

                appState.table.repaintBody({ data: appState.data });

                document.getElementById("submit-result").textContent =
                    JSON.stringify(newRecord, null, 2);

                updateStateCount();
            },
            onSubmit1: businessObject => {
                const record = { ...businessObject };
                columns.forEach(column => {
                    if (column.dataType === "number" && record[column.key] !== "") record[column.key] = Number(record[column.key]);
                });
                if (!record.itemName) return;
                appState.data.push(record);
                appState.table.repaintBody({ data: appState.data });
                renderOtherPresentations();
                showBusinessObject(record);
            },
            onCancel: () => { document.getElementById("selected-record").textContent = "Form cleared."; }
        }
    });
    form.render({ targetContainerId: "form-container", type: "simple" });
};

renderTable();
renderForm();
renderOtherPresentations();
