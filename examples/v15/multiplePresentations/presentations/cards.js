import template from "./cards.json" with { type: "json" };
import { buildFromTemplate } from "../shared/buildFromTemplate.js";
export default ({ container, data, onSelect } = {}) => {
    const grid = document.createElement("div");
    grid.className = "row row-cols-1 row-cols-md-2 g-3";
    data.forEach((record, index) => {
        const card = buildFromTemplate({ template, record: { ...record, index } });
        card.setAttribute("tabindex", "0");
        card.setAttribute("role", "button");
        card.addEventListener("click", () => onSelect?.(record));
        card.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onSelect?.(record);
            }
        });
        grid.append(card);
    });
    container.replaceChildren(grid);
};
