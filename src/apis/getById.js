import { getData } from '../services/configAxios';
export async function getPokemonById(id) {
    return getData(`/pokemon/${id}`);
}
