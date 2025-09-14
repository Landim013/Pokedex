import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { store } from './core';
import { router } from './routes';
import { GlobalStyle } from './styles/globalStyles';
import { theme } from './styles/theme';
export default function App() {
    return (_jsx(ThemeProvider, { theme: theme, children: _jsxs(Provider, { store: store, children: [_jsx(GlobalStyle, {}), _jsx(RouterProvider, { router: router })] }) }));
}
