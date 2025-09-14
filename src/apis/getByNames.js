import { getData } from '../services/configAxios';
export async function getPokemonByName(name) {
    return getData(`/pokemon/${name.toLowerCase()}`);
}
