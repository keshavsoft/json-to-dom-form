import template from "./dialog.json" with { type: "json" };
import { buildFromTemplate } from "../shared/buildFromTemplate.js";
export default ({ container, data } = {}) => {
    const root = document.createElement("div");
    const opener = document.createElement("button");
    opener.type = "button"; opener.className = "btn btn-outline-primary"; opener.textContent = "Open item dialog";
    const dialog = buildFromTemplate({ template, record: data[0] || {} });
    opener.addEventListener("click", () => dialog.showModal());
    dialog.querySelector("[data-dialog-close]")?.addEventListener("click", () => dialog.close());
    root.append(opener, dialog); container.replaceChildren(root);
};
