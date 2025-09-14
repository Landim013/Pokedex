import { pokemonTypes } from '../constants/pokemonTypes';
const typeColorMap = Object.fromEntries(pokemonTypes.map((t) => [t.name, t.color]));
export function getTypeColor(typeName) {
    return typeColorMap[typeName] ?? '#777';
}
