import template from "./breadcrumb.json" with { type: "json" };
import { buildFromTemplate } from "../shared/buildFromTemplate.js";
export default ({ container, data } = {}) => {
    const nav = document.createElement("nav");
    nav.setAttribute("aria-label", "Item breadcrumb");
    const list = document.createElement("ol"); list.className = "breadcrumb mb-0";
    data.slice(0, 3).forEach(record => list.append(buildFromTemplate({ template, record })));
    nav.append(list); container.replaceChildren(nav);
};
