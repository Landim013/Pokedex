import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import iconPikachu from '../../assets/image/pikachu.png';
import * as S from './styles';
export const ErrorMessage = ({ message }) => {
    return (_jsx(S.Container, { "data-testid": "error-message", children: _jsxs(S.ErrorMessage, { children: [_jsx(S.Icon, { src: iconPikachu, alt: "Icon pikachu" }), _jsx(S.Message, { children: message || 'Ops, pokémon não encontrado!' })] }) }));
};
