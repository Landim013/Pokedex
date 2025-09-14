import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as S from './styles';
function TypePill({ color, icon, label }) {
    return (_jsxs(S.Container, { "$color": color, children: [icon && _jsx("img", { src: icon, alt: label, width: 16, height: 16 }), _jsx(S.Text, { children: label })] }));
}
export default TypePill;
