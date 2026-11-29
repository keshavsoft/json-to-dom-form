import template from "./select.json" with { type: "json" };
import { buildFromTemplate } from "../shared/buildFromTemplate.js";
export default ({ container, data, onSelect } = {}) => {
    const select = document.createElement("select");
    select.className = "form-select";
    const prompt = document.createElement("option");
    prompt.value = "";
    prompt.textContent = "Choose an item...";
    select.append(prompt);
    data.forEach((record, index) => select.append(buildFromTemplate({ template, record: { ...record, index } })));
    select.addEventListener("change", () => {
        if (select.value === "") return;
        const record = data[Number(select.value)];
        if (record) onSelect?.(record);
    });
    container.replaceChildren(select);
};
