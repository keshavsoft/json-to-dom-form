import template from "./carouselSlide.json" with { type: "json" };
import { buildFromTemplate } from "../shared/buildFromTemplate.js";
export default ({ container, data, onSelect } = {}) => {
    let currentIndex = 0;
    const root = document.createElement("div");
    const slideHost = document.createElement("div");
    const controls = document.createElement("div");
    controls.className = "d-flex justify-content-between mt-3";
    const previous = document.createElement("button");
    previous.className = "btn btn-sm btn-outline-secondary";
    previous.type = "button"; previous.textContent = "Previous";
    const next = document.createElement("button");
    next.className = "btn btn-sm btn-outline-primary";
    next.type = "button"; next.textContent = "Next";
    const render = () => {
        const record = data[currentIndex];
        slideHost.replaceChildren(record ? buildFromTemplate({ template, record }) : document.createTextNode("No records"));
        onSelect?.(record);
    };
    previous.addEventListener("click", () => { currentIndex = (currentIndex - 1 + data.length) % data.length; render(); });
    next.addEventListener("click", () => { currentIndex = (currentIndex + 1) % data.length; render(); });
    controls.append(previous, next); root.append(slideHost, controls); render(); container.replaceChildren(root);
};
