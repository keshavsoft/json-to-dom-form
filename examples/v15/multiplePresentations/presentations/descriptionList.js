import template from "./descriptionList.json" with { type: "json" };
import { buildFromTemplate } from "../shared/buildFromTemplate.js";
export default ({ container, data } = {}) => {
    const root = document.createElement("div");
    data.slice(0, 2).forEach(record => {
        const section = document.createElement("section");
        section.className = "mb-3";
        const heading = document.createElement("h3");
        heading.className = "h6";
        heading.textContent = record.itemName;
        const dl = document.createElement("dl");
        [["Category",record.category],["Quantity",record.quantity],["Amount",record.amount]].forEach(([label,value]) =>
            dl.append(buildFromTemplate({ template, record: { label, value } }))
        );
        section.append(heading, dl);
        root.append(section);
    });
    container.replaceChildren(root);
};
