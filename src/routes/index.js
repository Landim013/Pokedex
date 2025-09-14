import { jsx as _jsx } from "react/jsx-runtime";
// src/routes/index.tsx
import { createBrowserRouter } from 'react-router-dom';
import Layout from '../components/Layout';
import Home from '../pages/Home';
import Statistics from '../pages/Statistics';
export const router = createBrowserRouter([
    {
        path: '/',
        element: _jsx(Layout, {}),
        children: [
            { index: true, element: _jsx(Home, {}) },
            { path: 'pokemon/:id', element: _jsx(Statistics, {}) },
        ],
    },
]);
