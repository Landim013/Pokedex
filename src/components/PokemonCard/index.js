import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useNavigate } from 'react-router-dom';
import { getPokemonImage } from '../../apis/getPokemonImage';
import { pokemonTypes } from '../../constants/pokemonTypes';
import SimpleButton from '../SimpleButtom';
import TypePill from '../TypePill';
import * as S from './styles';
function PokemonCard({ pokemon }) {
    const pokemonImage = getPokemonImage(pokemon.id);
    const navigate = useNavigate();
    function formatId(id) {
        if (id < 10)
            return `#00${id}`;
        if (id < 100)
            return `#0${id}`;
        return `#${id}`;
    }
    const mainType = pokemon.types[0]?.type.name ?? 'normal';
    const typeData = pokemonTypes.find((t) => t.name === mainType);
    const mainColor = typeData?.color ?? '#777';
    function goToDetails() {
        navigate(`/pokemon/${pokemon.id}`, { state: { pokemon } });
    }
    return (_jsxs(S.Container, { "data-testid": `card-${pokemon.name}`, children: [_jsx(S.Overlay, { "$color": mainColor }), _jsx(S.ImageWrapper, { children: _jsx("img", { src: pokemonImage, alt: pokemon.name, loading: "lazy" }) }), _jsx(S.Number, { children: formatId(pokemon.id) }), _jsx(S.Name, { children: pokemon.name }), _jsx(S.Types, { children: pokemon.types.map(({ type }) => {
                    const typeData = pokemonTypes.find((t) => t.name === type.name);
                    const color = typeData?.color ?? '#777';
                    const icon = typeData?.icon ?? '';
                    return _jsx(TypePill, { color: color, icon: icon, label: type.name }, type.name);
                }) }), _jsxs(S.Features, { children: [_jsxs(S.Spec, { children: [_jsxs(S.Metrics, { children: [(pokemon.weight / 10).toFixed(1), " kg"] }), _jsx("span", { children: "Peso" })] }), _jsxs(S.Spec, { children: [_jsxs(S.Metrics, { children: [(pokemon.height / 10).toFixed(1), " m"] }), _jsx("span", { children: "Altura" })] })] }), _jsx(SimpleButton, { text: "Mais detalhes", color: mainColor, onClick: goToDetails, position: "absolute", borderRadius: "0 0 20px 20px", height: "50px" })] }));
}
export default PokemonCard;
