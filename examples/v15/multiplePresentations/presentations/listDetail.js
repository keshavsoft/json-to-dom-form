import template from "./listDetail.json" with { type: "json" };
import { buildFromTemplate } from "../shared/buildFromTemplate.js";
export default ({ container, data, onSelect } = {}) => {
    const row = document.createElement("div"); row.className = "row g-3";
    const left = document.createElement("div"); left.className = "col-5";
    const right = document.createElement("div"); right.className = "col-7";
    const list = document.createElement("div"); list.className = "list-group";
    const detail = document.createElement("div"); detail.className = "small text-secondary";
    detail.textContent = "Choose a record.";
    data.forEach((record, index) => {
        const button = buildFromTemplate({ template, record: { ...record, index } });
        button.addEventListener("click", () => {
            detail.textContent = `${record.itemName} · ${record.category} · ${record.quantity} units · ${record.amount}`;
            onSelect?.(record);
        });
        list.append(button);
    });
    left.append(list); right.append(detail); row.append(left,right); container.replaceChildren(row);
};
