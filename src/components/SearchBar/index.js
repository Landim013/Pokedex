import { jsx as _jsx } from "react/jsx-runtime";
import { Input } from 'antd';
import { useState } from 'react';
import * as S from './styles';
function SearchBar({ onResult }) {
    const [value, setValue] = useState('');
    function handleSearch(raw) {
        const name = (raw ?? value).trim().toLowerCase();
        onResult(name);
    }
    return (_jsx(S.Container, { "data-testid": "search-input", children: _jsx(Input.Search, { value: value, onChange: (e) => setValue(e.target.value), onSearch: handleSearch, allowClear: true, placeholder: "Pesquisar Pok\u00E9mon", enterButton: true }) }));
}
export default SearchBar;
