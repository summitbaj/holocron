import { SWCharacter } from './types';

// Extensions to map our local timeline IDs to the "films" array in character objects.
// Since SWAPI uses URLs, we will use special "local:" prefixed strings for our extended content
// to differentiate them and parse them easily in `timelineMapping.ts`.

export const extendedCharacters: SWCharacter[] = [
    {
        name: "Din Djarin",
        height: "183",
        mass: "unknown",
        hair_color: "unknown",
        skin_color: "unknown",
        eye_color: "brown",
        birth_year: "unknown",
        gender: "male",
        homeworld: "unknown",
        films: [
            "local:mandalorian",
            "local:bobafett"
        ],
        species: [],
        vehicles: [],
        starships: [],
        created: new Date().toISOString(),
        edited: new Date().toISOString(),
        url: "local:din-djarin"
    },
    {
        name: "Grogu",
        height: "34",
        mass: "unknown",
        hair_color: "white",
        skin_color: "green",
        eye_color: "black",
        birth_year: "unknown",
        gender: "male",
        homeworld: "unknown",
        films: [
            "local:mandalorian",
            "local:bobafett"
        ],
        species: [],
        vehicles: [],
        starships: [],
        created: new Date().toISOString(),
        edited: new Date().toISOString(),
        url: "local:grogu"
    },
    {
        name: "Ahsoka Tano",
        height: "170",
        mass: "unknown",
        hair_color: "white",
        skin_color: "orange",
        eye_color: "blue",
        birth_year: "36BBY",
        gender: "female",
        homeworld: "Shili",
        films: [
            "local:clone-wars-movie",
            "local:clone-wars-series",
            "local:rebels",
            "local:mandalorian",
            "local:bobafett",
            "local:ahsoka"
        ],
        species: [],
        vehicles: [],
        starships: [],
        created: new Date().toISOString(),
        edited: new Date().toISOString(),
        url: "local:ahsoka-tano"
    },
    {
        name: "Cassian Andor",
        height: "178",
        mass: "68",
        hair_color: "brown",
        skin_color: "light",
        eye_color: "brown",
        birth_year: "26BBY",
        gender: "male",
        homeworld: "Kenari",
        films: [
            "local:andor",
            "local:rogue-one"
        ],
        species: [],
        vehicles: [],
        starships: [],
        created: new Date().toISOString(),
        edited: new Date().toISOString(),
        url: "local:cassian-andor"
    },
    {
        name: "Jyn Erso",
        height: "160",
        mass: "unknown",
        hair_color: "brown",
        skin_color: "light",
        eye_color: "green",
        birth_year: "21BBY",
        gender: "female",
        homeworld: "Vallt",
        films: [
            "local:rogue-one"
        ],
        species: [],
        vehicles: [],
        starships: [],
        created: new Date().toISOString(),
        edited: new Date().toISOString(),
        url: "local:jyn-erso"
    },
    {
        name: "Rey Skywalker",
        height: "170",
        mass: "54",
        hair_color: "brown",
        skin_color: "light",
        eye_color: "hazel",
        birth_year: "15ABY",
        gender: "female",
        homeworld: "Jakku",
        films: [
            "local:ep7",
            "local:ep8",
            "local:ep9"
        ],
        species: [],
        vehicles: [],
        starships: [],
        created: new Date().toISOString(),
        edited: new Date().toISOString(),
        url: "local:rey"
    },
    {
        name: "Kylo Ren",
        height: "189",
        mass: "89",
        hair_color: "black",
        skin_color: "light",
        eye_color: "brown",
        birth_year: "5ABY",
        gender: "male",
        homeworld: "Chandrila",
        films: [
            "local:ep7",
            "local:ep8",
            "local:ep9"
        ],
        species: [],
        vehicles: [],
        starships: [],
        created: new Date().toISOString(),
        edited: new Date().toISOString(),
        url: "local:kylo-ren"
    }
];
