import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import iconGithub from '../../../../assets/icons/github.svg';
import iconLinkedin from '../../../../assets/icons/linkedin.svg';
import * as S from './styles';
export const Footer = () => {
    return (_jsx("div", { children: _jsxs(S.Container, { children: [_jsxs(S.Copy, { children: [_jsx("span", { children: "Conte\u00FAdo de Pok\u00E9mon \u00A9 Nintendo & The Pok\u00E9mon Company." }), _jsx("span", { children: "Fonte de dados: PokeAPI \u2014 pokeapi.co." })] }), _jsxs(S.SocialMidia, { children: [_jsx("a", { href: "https://www.linkedin.com/in/douglas-landim/", target: "_blank", rel: "noopener noreferrer", children: _jsx(S.Icon, { src: iconLinkedin, alt: "\u00CDcone do LinkedIn" }) }), _jsx("a", { href: "https://github.com/Landim013", target: "_blank", rel: "noopener noreferrer", children: _jsx(S.Icon, { src: iconGithub, alt: "\u00CDcone do GitHub" }) })] })] }) }));
};
