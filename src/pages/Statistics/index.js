import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { getPokemonImage } from '../../apis/getPokemonImage';
import IconHeight from '../../assets/icons/height.svg';
import iconLeft from '../../assets/icons/left.svg';
import pokeball from '../../assets/icons/pokeball.svg';
import iconRight from '../../assets/icons/right.svg';
import IconWeight from '../../assets/icons/weight.svg';
import { ErrorMessage } from '../../components/ErrorMessage';
import { Loading } from '../../components/Loading';
import SimpleButton from '../../components/SimpleButtom';
import StatsBarChart from '../../components/StatusBarChart';
import StatsRadarChart from '../../components/StatusRadarChart';
import TypePill from '../../components/TypePill';
import { pokemonTypes } from '../../constants/pokemonTypes';
import { useAppDispatch, useAppSelector } from '../../core/hooks';
import { loadDetails } from '../../core/slices/pokedexSlice';
import { useIsMobile } from '../../hooks/useIsMobile';
import * as S from './styles';
function Statistics() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const isMobile = useIsMobile();
    const { status, error } = useAppSelector((s) => s.pokedex);
    const { id } = useParams();
    const { state } = useLocation();
    const currentId = Number(id);
    const details = useAppSelector((s) => s.pokedex.detailsById[currentId]);
    const pokemon = details?.pokemon ?? state?.pokemon ?? null;
    const description = details?.description ?? '';
    const [chartType, setChartType] = useState('bar');
    const mainType = pokemon.types[0]?.type.name ?? 'normal';
    const typeData = pokemonTypes.find((t) => t.name === mainType);
    const mainColor = typeData?.color ?? '#adcab8';
    const total = useAppSelector((s) => s.pokedex.total) || 1010;
    const hasPrev = currentId > 1;
    const hasNext = currentId < total;
    const pokemonImage = getPokemonImage(pokemon.id);
    const stats = pokemon.stats.map((s) => ({
        name: s.stat.name.toUpperCase(),
        value: s.base_stat,
        color: mainColor,
    }));
    const pokePrevious = useCallback(() => {
        if (hasPrev)
            navigate(`/pokemon/${currentId - 1}`);
    }, [hasPrev, navigate, currentId]);
    const pokeNext = useCallback(() => {
        if (hasNext)
            navigate(`/pokemon/${currentId + 1}`);
    }, [hasNext, navigate, currentId]);
    useEffect(() => {
        if (!id)
            return;
        if (!details)
            dispatch(loadDetails(Number(id)));
    }, [id, details, dispatch]);
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'ArrowLeft')
                pokePrevious();
            if (e.key === 'ArrowRight')
                pokeNext();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [pokePrevious, pokeNext]);
    useEffect(() => {
        if (hasNext)
            dispatch(loadDetails(currentId + 1));
        if (hasPrev)
            dispatch(loadDetails(currentId - 1));
    }, [currentId, hasNext, hasPrev, dispatch]);
    if (!id)
        return _jsx(ErrorMessage, { message: "ID inv\u00E1lido." });
    if (!pokemon && status === 'loading')
        return _jsx(Loading, {});
    if (!pokemon && status === 'failed')
        return _jsx(ErrorMessage, { message: error });
    if (!pokemon)
        return _jsx(ErrorMessage, { message: "Pok\u00E9mon n\u00E3o encontrado." });
    if (status === 'failed')
        return _jsx(ErrorMessage, { message: error });
    return (_jsx(_Fragment, { children: _jsxs(S.Container, { children: [_jsxs(S.Content, { "$color": mainColor, children: [_jsxs(S.ContantLeft, { children: [_jsxs(S.Statistic, { children: [_jsx(S.Name, { "$color": stats[0].color, children: pokemon.name.toUpperCase() }), _jsxs(S.Information, { children: [_jsx(S.Icon, { src: IconWeight }), "Peso: ", pokemon.weight / 10, " kg"] }), _jsxs(S.Information, { children: [_jsx(S.Icon, { src: IconHeight }), "Altura: ", pokemon.height / 10, " m"] }), _jsx(S.Types, { children: pokemon.types.map(({ type }) => {
                                                const typeData = pokemonTypes.find((t) => t.name === type.name);
                                                const color = typeData?.color ?? '#777';
                                                const icon = typeData?.icon ?? '';
                                                return _jsx(TypePill, { color: color, icon: icon, label: type.name }, type.name);
                                            }) })] }), chartType === 'bar' ? (_jsx(S.GraphicBAr, { children: _jsx(StatsBarChart, { stats: stats }) })) : (_jsx(S.GraphicChart, { children: _jsx(StatsRadarChart, { stats: stats }) })), _jsxs(S.ButtonGraphic, { children: [_jsx(SimpleButton, { text: "Barra", width: "140px", onClick: () => setChartType('bar'), active: chartType === 'bar' ? true : false }), _jsx(SimpleButton, { active: chartType === 'radar' ? true : false, text: "Radar", width: "140px", onClick: () => setChartType('radar') })] })] }), _jsxs(S.ContantRight, { children: [_jsx(S.Image, { src: pokemonImage, alt: pokemon.name, loading: "lazy" }), _jsx(S.ResumePokemon, { "$color": stats[0].color, children: description })] }), _jsx(S.ImagePokeball, { src: pokeball, alt: "Pokeball" })] }), _jsxs(S.NavBar, { children: [_jsx(SimpleButton, { text: "", width: isMobile ? '80px' : '140px', height: isMobile ? '50px' : '70px', icon: iconLeft, sizeIcon: isMobile ? '80px' : '140px', onClick: pokePrevious, ...(!hasPrev ? { disabled: true } : {}) }), _jsx(SimpleButton, { text: "", icon: iconRight, sizeIcon: isMobile ? '80px' : '140px', width: isMobile ? '80px' : '140px', height: isMobile ? '50px' : '70px', onClick: pokeNext, ...(!hasNext ? { disabled: true } : {}) })] })] }) }));
}
export default Statistics;
