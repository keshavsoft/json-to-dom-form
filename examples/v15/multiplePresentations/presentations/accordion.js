import template from "./accordion.json" with { type: "json" };
import { buildFromTemplate } from "../shared/buildFromTemplate.js";
export default ({ container, data } = {}) => {
    const fragment = document.createDocumentFragment();
    data.forEach(record => fragment.append(buildFromTemplate({ template, record })));
    container.replaceChildren(fragment);
};
