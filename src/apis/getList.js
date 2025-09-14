import { getData } from '../services/configAxios';
export async function listPokemons(page = 1, limit = 12) {
    const offset = (page - 1) * limit;
    const list = await getData(`/pokemon?offset=${offset}&limit=${limit}`);
    // detalhe por nome (cada item vira Pokemon completo)
    const results = await Promise.all(list.results.map(({ name }) => getData(`/pokemon/${name}`)));
    return { results, total: list.count };
}
