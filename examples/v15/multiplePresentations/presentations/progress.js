import template from "./progress.json" with { type: "json" };
import { buildFromTemplate } from "../shared/buildFromTemplate.js";
export default ({ container, data } = {}) => {
    const max = Math.max(...data.map(record => Number(record.quantity) || 0), 1);
    const fragment = document.createDocumentFragment();
    data.forEach(record => fragment.append(buildFromTemplate({
        template, record: { ...record, progressValue: Math.round((Number(record.quantity) / max) * 100) }
    })));
    container.replaceChildren(fragment);
};
