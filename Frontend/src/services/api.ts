import axios from 'axios';

const BACKEND_URL = 'http://localhost:8000/api/index.php';
const COCKTAIL_DB_URL = 'https://www.thecocktaildb.com/api/json/v1/1';

export const backendApi = axios.create({
    baseURL: BACKEND_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const externalApi = {
    // 1. Search by name (External)
    searchByName: async (name: string) => {
        const response = await axios.get(`${COCKTAIL_DB_URL}/search.php?s=${name}`);
        return response.data.drinks;
    },

    // 1b. Search by first letter
    searchByLetter: async (letter: string) => {
        const response = await axios.get(`${COCKTAIL_DB_URL}/search.php?f=${letter}`);
        return response.data.drinks;
    },

    // 2. Random cocktail (External)
    getRandom: async () => {
        const response = await axios.get(`${COCKTAIL_DB_URL}/random.php`);
        return response.data.drinks[0];
    },

    // 2b. Lookup full details by ID
    getById: async (id: string) => {
        const response = await axios.get(`${COCKTAIL_DB_URL}/lookup.php?i=${id}`);
        return response.data.drinks ? response.data.drinks[0] : null;
    },

    // 3. Filters
    filterByIngredient: async (ingredient: string) => {
        const response = await axios.get(`${COCKTAIL_DB_URL}/filter.php?i=${ingredient}`);
        return response.data.drinks;
    },

    filterByAlcoholic: async (isAlcoholic: boolean) => {
        const type = isAlcoholic ? 'Alcoholic' : 'Non_Alcoholic';
        const response = await axios.get(`${COCKTAIL_DB_URL}/filter.php?a=${type}`);
        return response.data.drinks;
    },

    filterByCategory: async (category: string) => {
        const response = await axios.get(`${COCKTAIL_DB_URL}/filter.php?c=${category}`);
        return response.data.drinks;
    },

    filterByGlass: async (glass: string) => {
        const response = await axios.get(`${COCKTAIL_DB_URL}/filter.php?g=${glass}`);
        return response.data.drinks;
    },

    // 4. Lists
    listCategories: async () => {
        const response = await axios.get(`${COCKTAIL_DB_URL}/list.php?c=list`);
        return response.data.drinks;
    },

    listIngredients: async () => {
        const response = await axios.get(`${COCKTAIL_DB_URL}/list.php?i=list`);
        return response.data.drinks;
    },

    // 5. Sync and Cache locally (Hits local Backend)
    syncAndCache: async (apiId: string) => {
        const response = await backendApi.get(`/sync/${apiId}`);
        return response.data;
    },

    // 6. Get local cocktails (Hits local Backend)
    getLocalCocktails: async () => {
        const response = await backendApi.get('/cocktails');
        return response.data;
    },

    // 7. Get local Recommendations (Hits local Backend)
    getRecommendations: async (prefs: { strength: number, sweetness: number }) => {
        const response = await backendApi.post('/recommend', prefs);
        return response.data;
    },

    // 8. Create Manual Cocktail (Hits local Backend)
    createManual: async (data: any) => {
        const response = await backendApi.post('/cocktails', data);
        return response.data;
    }
};

// Image Utilities based on TheCocktailDB guidelines
export const getDrinkImage = (url: string, size: 'small' | 'medium' | 'large' = 'medium') => {
    if (!url) return '';
    return `${url}/${size}`;
};

export const getIngredientImage = (name: string, size: 'small' | 'medium' | 'large' = 'medium') => {
    const formattedName = name.replace(/ /g, '%20');
    const suffix = size === 'large' ? '' : `-${size}`;
    return `https://www.thecocktaildb.com/images/ingredients/${formattedName}${suffix}.png`;
};
