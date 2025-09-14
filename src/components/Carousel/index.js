import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Carousel } from 'antd';
import imgAsh from '../../assets/image/ash.png';
import imgBrock from '../../assets/image/brock.png';
import imgMisty from '../../assets/image/misty.png';
import * as S from './styles';
const items = [
    {
        title: 'Ash Ketchum',
        desc: 'Treinador determinado e sonhador, sempre em busca de se tornar um Mestre Pokémon. Sua coragem e amizade com Pikachu são suas maiores marcas.',
        img: imgAsh,
        bg: 'ash',
    },
    {
        title: 'Misty',
        desc: 'Líder do Ginásio de Cerulean, especialista em Pokémon do tipo Água. Forte, confiante e companheira de jornada de Ash, traz equilíbrio e firmeza ao grupo.',
        img: imgMisty,
        bg: 'misty',
    },
    {
        title: 'Brock',
        desc: 'Líder do Ginásio de Pewter e especialista em Pokémon do tipo Pedra. Cuidadoso e responsável, atua como guia e “irmão mais velho” durante as aventuras.',
        img: imgBrock,
        bg: 'brock',
    },
];
export default function HeaderCarousel() {
    return (_jsx(S.Container, { children: _jsx(Carousel, { autoplay: true, autoplaySpeed: 7000, children: items.map((item) => (_jsxs(S.Slide, { "$bg": item.bg, children: [_jsxs(S.ContentLeft, { children: [_jsx(S.Title, { children: item.title }), _jsx(S.SubTitle, { children: item.desc })] }), _jsx(S.Image, { src: item.img, alt: item.title })] }, item.title))) }) }));
}
