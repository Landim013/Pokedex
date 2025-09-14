import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/components/StatsLines/index.tsxK
import { Progress } from 'antd';
import * as S from './styles';
function StatsLines({ stats, max = 125 }) {
    return (_jsx(S.Container, { children: stats.map((s) => {
            const pct = Math.max(0, Math.min(100, Math.round((s.value / max) * 100)));
            return (_jsxs(S.Row, { children: [_jsxs(S.Label, { children: [s.name.toUpperCase(), ": ", _jsx(S.Value, { children: s.value })] }), _jsx(S.Bar, { children: _jsx(Progress, { percent: pct, showInfo: false, strokeColor: s.color, trailColor: "rgba(255,255,255,0.12)", strokeLinecap: "round", size: { height: 20 } }) })] }, s.name));
        }) }));
}
export default StatsLines;
