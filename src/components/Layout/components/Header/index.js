import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useNavigate } from 'react-router-dom';
import iconHome from '../../../../assets/icons/home.svg';
import logo from '../../../../assets/icons/logo.svg';
import { useAppDispatch } from '../../../../core/hooks';
import { loadPokemons, searchByName, setPage } from '../../../../core/slices/pokedexSlice';
import HeaderCarousel from '../../../Carousel';
import SearchBar from '../../../SearchBar';
import SimpleButton from '../../../SimpleButtom';
import * as S from './styles';
function Header({ showCarousel = false }) {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    async function handleSearchResult(name) {
        if (name) {
            try {
                const pokemon = await dispatch(searchByName(name)).unwrap();
                navigate(`/pokemon/${pokemon.id}`, { state: { pokemon } });
            }
            catch { }
        }
        else {
            dispatch(setPage(1));
            navigate('/');
        }
    }
    return (_jsxs(S.Container, { children: [showCarousel && _jsx(HeaderCarousel, {}), _jsxs(S.Header, { children: [_jsx(S.Logo, { src: logo, alt: "Logo" }), _jsx(S.ContentSearchBar, { children: _jsx(SearchBar, { onResult: handleSearchResult }) })] }), _jsx(S.ContentButton, { children: _jsx(SimpleButton, { text: "Inicio", icon: iconHome, width: "140px", onClick: () => {
                        dispatch(setPage(1));
                        dispatch(loadPokemons(1));
                        navigate('/');
                    } }) })] }));
}
export default Header;
