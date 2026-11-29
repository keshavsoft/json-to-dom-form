import template from "./unorderedList.json" with { type: "json" };
import { buildFromTemplate } from "../shared/buildFromTemplate.js";
export default ({ container, data, onSelect } = {}) => {
    const list = document.createElement("ul");
    list.className = "list-group";
    data.forEach((record, index) => {
        const item = buildFromTemplate({ template, record: { ...record, index } });
        item.setAttribute("tabindex", "0");
        item.addEventListener("click", () => onSelect?.(record));
        item.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onSelect?.(record);
            }
        });
        list.append(item);
    });
    container.replaceChildren(list);
};
