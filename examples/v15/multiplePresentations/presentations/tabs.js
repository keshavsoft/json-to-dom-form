import template from "./tabs.json" with { type: "json" };
import { buildFromTemplate } from "../shared/buildFromTemplate.js";
export default ({ container, data, onSelect } = {}) => {
    const nav = document.createElement("div");
    nav.className = "nav nav-tabs";
    const panel = document.createElement("div");
    panel.className = "border border-top-0 rounded-bottom p-3 small";
    panel.textContent = data.length ? `${data[0].category} · Quantity ${data[0].quantity} · Amount ${data[0].amount}` : "";
    data.forEach((record, index) => {
        const button = buildFromTemplate({ template, record: { ...record, index } });
        if (index === 0) { button.classList.add("active"); button.setAttribute("aria-selected", "true"); }
        button.addEventListener("click", () => {
            nav.querySelectorAll("button").forEach(item => { item.classList.remove("active"); item.setAttribute("aria-selected", "false"); });
            button.classList.add("active"); button.setAttribute("aria-selected", "true");
            panel.textContent = `${record.category} · Quantity ${record.quantity} · Amount ${record.amount}`;
            onSelect?.(record);
        });
        nav.append(button);
    });
    container.replaceChildren(nav, panel);
};
