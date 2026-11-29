import template from "./tree.json" with { type: "json" };
import { buildFromTemplate } from "../shared/buildFromTemplate.js";
export default ({ container, data, onSelect } = {}) => {
    const tree = document.createElement("ul");
    tree.className = "list-unstyled";
    const groups = data.reduce((result, record) => {
        (result[record.category] ??= []).push(record);
        return result;
    }, {});
    Object.entries(groups).forEach(([category, records]) => {
        const group = document.createElement("li");
        const heading = document.createElement("div");
        heading.className = "fw-semibold mt-2";
        heading.textContent = category;
        const children = document.createElement("ul");
        children.className = "list-unstyled ms-3 border-start ps-3";
        records.forEach(record => {
            const item = buildFromTemplate({ template, record });
            item.addEventListener("click", () => onSelect?.(record));
            children.append(item);
        });
        group.append(heading, children);
        tree.append(group);
    });
    container.replaceChildren(tree);
};
