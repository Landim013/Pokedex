import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { Outlet, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import Header from './components/Header';
function Layout() {
    const location = useLocation();
    return (_jsxs(_Fragment, { children: [_jsx(Header, { showCarousel: location.pathname === '/' }), _jsx("main", { children: _jsx(Outlet, {}) }), _jsx(Footer, {})] }));
}
export default Layout;
