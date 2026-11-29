import template from "./badge.json" with { type: "json" };
import { buildFromTemplate } from "../shared/buildFromTemplate.js";
export default ({ container, data } = {}) => {
    const counts = data.reduce((result, record) => {
        result[record.category] = (result[record.category] || 0) + 1;
        return result;
    }, {});
    const root = document.createElement("div");
    Object.entries(counts).forEach(([category, count]) =>
        root.append(buildFromTemplate({ template, record: { category, count } }))
    );
    container.replaceChildren(root);
};
