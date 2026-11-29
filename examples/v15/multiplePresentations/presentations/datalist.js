import template from "./datalist.json" with { type: "json" };
import { buildFromTemplate } from "../shared/buildFromTemplate.js";
export default ({ container, data, onSelect } = {}) => {
    const input = document.createElement("input");
    input.className = "form-control";
    input.setAttribute("list", "item-suggestions");
    input.placeholder = "Start typing an item name...";
    const datalist = document.createElement("datalist");
    datalist.id = "item-suggestions";
    data.forEach(record => datalist.append(buildFromTemplate({ template, record })));
    input.addEventListener("change", () => {
        const record = data.find(item => item.itemName === input.value);
        if (record) onSelect?.(record);
    });
    container.replaceChildren(input, datalist);
};
