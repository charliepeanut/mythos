import ClockComponent from "@scripts/web-components/clock-component.js";

(() => {
    if (!customElements.get("clock-component")) {
        customElements.define("clock-component", ClockComponent);
    }
})();