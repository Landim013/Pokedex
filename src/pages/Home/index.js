import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { Pagination } from 'antd';
import { useEffect } from 'react';
import { ErrorMessage } from '../../components/ErrorMessage';
import { Loading } from '../../components/Loading';
import PokemonCard from '../../components/PokemonCard';
import { useAppDispatch, useAppSelector } from '../../core/hooks';
import { loadPokemons, setPage } from '../../core/slices/pokedexSlice';
import * as S from './styles';
function Home() {
    const { list, total, page, pageSize, status, error } = useAppSelector((s) => s.pokedex);
    const dispatch = useAppDispatch();
    useEffect(() => {
        dispatch(loadPokemons(page));
    }, [page, dispatch]);
    function handleChange(nextPage) {
        dispatch(setPage(nextPage));
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (status === 'loading')
        return _jsx(Loading, {});
    if (status === 'failed')
        return _jsx(ErrorMessage, { message: error });
    return (_jsx(S.Container, { children: _jsx(S.Inner, { children: _jsxs(_Fragment, { children: [_jsx(S.Grid, { children: list.map((pokemon) => (_jsx(PokemonCard, { pokemon: pokemon }, pokemon.id))) }), _jsx(Pagination, { current: page, total: total, pageSize: pageSize, showSizeChanger: false, onChange: handleChange, style: { display: 'flex', justifyContent: 'center', marginTop: 24 } })] }) }) }));
}
export default Home;
