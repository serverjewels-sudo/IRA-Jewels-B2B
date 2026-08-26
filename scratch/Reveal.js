"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Reveal;
var jsx_runtime_1 = require("react/jsx-runtime");
var react_1 = require("react");
function Reveal(_a) {
    var children = _a.children, _b = _a.className, className = _b === void 0 ? "" : _b, _c = _a.delay, delay = _c === void 0 ? 0 : _c;
    var _d = (0, react_1.useState)(false), isVisible = _d[0], setIsVisible = _d[1];
    var ref = (0, react_1.useRef)(null);
    (0, react_1.useEffect)(function () {
        var observer = new IntersectionObserver(function (_a) {
            var entry = _a[0];
            if (entry.isIntersecting) {
                setIsVisible(true);
                if (ref.current)
                    observer.unobserve(ref.current);
            }
        }, { threshold: 0.12 });
        if (ref.current)
            observer.observe(ref.current);
        return function () { return observer.disconnect(); };
    }, []);
    return ((0, jsx_runtime_1.jsx)("div", { ref: ref, style: { transitionDelay: "".concat(delay, "ms") }, className: "transition-all duration-[800ms] ease-out ".concat(isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6", " ").concat(className), children: children }));
}
