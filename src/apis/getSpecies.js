import { getData } from '../services/configAxios';
export async function getPokemonDescription(idOrName) {
    const data = await getData(`/pokemon-species/${idOrName}`);
    const entry = data.flavor_text_entries.find((e) => e.language.name === 'pt') ||
        data.flavor_text_entries.find((e) => e.language.name === 'en');
    return entry ? entry.flavor_text.replace(/\s+/g, ' ').trim() : '';
}
