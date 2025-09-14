import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as S from './styles';
function SimpleButton({ width, height, text, color, position, borderRadius, icon, sizeIcon, fontSize, borderColor, active, disabled, onClick, }) {
    return (_jsxs(S.Button, { "$width": width, "$height": height, "$color": color, "$position": position, "$borderRadius": borderRadius, "$borderColor": borderColor, "$active": active, "$fontSize": fontSize, "$disabled": disabled, onClick: onClick, children: [icon && _jsx(S.Icon, { "$sizeIcon": sizeIcon, src: icon, alt: "Icon" }), text] }));
}
export default SimpleButton;
