import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Ingredient {
    id: string;
    name: string;
    amount: number;
    abv: number;
    sugar: number;
    acid: number;
    bitter: number;
    color?: string;
}

export interface Cocktail {
    id: string;
    name: string;
    baseSpirit: string;
    ingredients: Ingredient[];
    method: 'Shaken' | 'Stirred' | 'Built' | 'Blended' | 'Layered';
    glassType: 'Highball' | 'Martini' | 'Rocks' | 'Coupe' | 'Nick & Nora';
    flavorTags: string[];
    notes?: string;
    abv: number;
    balance: {
        sweet: number;
        sour: number;
        bitter: number;
    };
    createdAt: number;
}

interface MixologyState {
    currentCocktail: Cocktail;
    savedCocktails: Cocktail[];
    setName: (name: string) => void;
    setBaseSpirit: (spirit: string) => void;
    addIngredient: (ing: Partial<Ingredient>) => void;
    updateIngredient: (id: string, updates: Partial<Ingredient>) => void;
    removeIngredient: (id: string) => void;
    setMethod: (method: Cocktail['method']) => void;
    setGlassType: (glass: Cocktail['glassType']) => void;
    toggleFlavorTag: (tag: string) => void;
    setNotes: (notes: string) => void;
    calculateStats: () => void;
    saveCocktail: () => void;
    duplicateCocktail: (id: string) => void;
    deleteCocktail: (id: string) => void;
    resetCurrent: () => void;
    randomize: () => void;
}

const INITIAL_COCKTAIL: Cocktail = {
    id: '',
    name: '',
    baseSpirit: 'Vodka',
    ingredients: [],
    method: 'Shaken',
    glassType: 'Coupe',
    flavorTags: [],
    abv: 0,
    balance: { sweet: 0, sour: 0, bitter: 0 },
    createdAt: Date.now(),
};

export const useMixologyStore = create<MixologyState>()(
    persist(
        (set, get) => ({
            currentCocktail: { ...INITIAL_COCKTAIL, id: Math.random().toString(36).substr(2, 9) },
            savedCocktails: [],

            setName: (name) => set((state) => ({ currentCocktail: { ...state.currentCocktail, name } })),
            setBaseSpirit: (baseSpirit) => set((state) => ({ currentCocktail: { ...state.currentCocktail, baseSpirit } })),

            addIngredient: (ing) => {
                const newIng: Ingredient = {
                    id: Math.random().toString(36).substr(2, 9),
                    name: ing.name || '',
                    amount: ing.amount || 30,
                    abv: ing.abv || 0,
                    sugar: ing.sugar || 0,
                    acid: ing.acid || 0,
                    bitter: ing.bitter || 0,
                    color: ing.color || '#c5a059'
                };
                set((state) => ({
                    currentCocktail: {
                        ...state.currentCocktail,
                        ingredients: [...state.currentCocktail.ingredients, newIng]
                    }
                }));
                get().calculateStats();
            },

            updateIngredient: (id, updates) => {
                set((state) => ({
                    currentCocktail: {
                        ...state.currentCocktail,
                        ingredients: state.currentCocktail.ingredients.map(ing =>
                            ing.id === id ? { ...ing, ...updates } : ing
                        )
                    }
                }));
                get().calculateStats();
            },

            removeIngredient: (id) => {
                set((state) => ({
                    currentCocktail: {
                        ...state.currentCocktail,
                        ingredients: state.currentCocktail.ingredients.filter(ing => ing.id !== id)
                    }
                }));
                get().calculateStats();
            },

            setMethod: (method) => set((state) => ({ currentCocktail: { ...state.currentCocktail, method } })),
            setGlassType: (glassType) => set((state) => ({ currentCocktail: { ...state.currentCocktail, glassType } })),

            toggleFlavorTag: (tag) => set((state) => {
                const tags = state.currentCocktail.flavorTags;
                const newTags = tags.includes(tag) ? tags.filter(t => t !== tag) : [...tags, tag];
                return { currentCocktail: { ...state.currentCocktail, flavorTags: newTags } };
            }),

            setNotes: (notes) => set((state) => ({ currentCocktail: { ...state.currentCocktail, notes } })),

            calculateStats: () => {
                const cocktail = get().currentCocktail;
                const ings = cocktail.ingredients;
                if (ings.length === 0) {
                    set((state) => ({ currentCocktail: { ...state.currentCocktail, abv: 0, balance: { sweet: 0, sour: 0, bitter: 0 } } }));
                    return;
                }

                const totalVol = ings.reduce((sum, i) => sum + i.amount, 0);
                const totalAlc = ings.reduce((sum, i) => sum + (i.amount * (i.abv / 100)), 0);
                const abv = totalVol > 0 ? (totalAlc / totalVol) * 100 : 0;

                const sweet = ings.reduce((sum, i) => sum + (i.amount * i.sugar), 0) / (totalVol || 1);
                const sour = ings.reduce((sum, i) => sum + (i.amount * i.acid), 0) / (totalVol || 1);
                const bitter = ings.reduce((sum, i) => sum + (i.amount * i.bitter), 0) / (totalVol || 1);

                set((state) => ({
                    currentCocktail: {
                        ...state.currentCocktail,
                        abv: parseFloat(abv.toFixed(1)),
                        balance: { sweet, sour, bitter }
                    }
                }));
            },

            saveCocktail: () => {
                const current = get().currentCocktail;
                if (!current.name) return;
                set((state) => ({
                    savedCocktails: [current, ...state.savedCocktails],
                }));
                get().resetCurrent();
            },

            duplicateCocktail: (id) => {
                const cocktail = get().savedCocktails.find(c => c.id === id);
                if (cocktail) {
                    const duplicated = {
                        ...cocktail,
                        id: Math.random().toString(36).substr(2, 9),
                        name: `${cocktail.name} (Copy)`,
                        createdAt: Date.now()
                    };
                    set((state) => ({
                        savedCocktails: [duplicated, ...state.savedCocktails]
                    }));
                }
            },

            deleteCocktail: (id) => set((state) => ({
                savedCocktails: state.savedCocktails.filter(c => c.id !== id)
            })),

            resetCurrent: () => set({
                currentCocktail: { ...INITIAL_COCKTAIL, id: Math.random().toString(36).substr(2, 9) }
            }),

            randomize: () => {
                const spirits = ['Vodka', 'Gin', 'Rum', 'Whiskey', 'Tequila'];
                const randomSpirit = spirits[Math.floor(Math.random() * spirits.length)];
                const names = ['The Midnight Sun', 'Neon Orchard', 'Silver Lining', 'Velvet Punch', 'High Octane'];

                set((state) => ({
                    currentCocktail: {
                        ...state.currentCocktail,
                        name: names[Math.floor(Math.random() * names.length)],
                        baseSpirit: randomSpirit,
                        ingredients: [
                            { id: '1', name: randomSpirit, amount: 60, abv: 40, sugar: 0, acid: 0, bitter: 0, color: '#f8fafc' },
                            { id: '2', name: 'Lime Juice', amount: 30, abv: 0, sugar: 1, acid: 8, bitter: 0, color: '#bef264' },
                            { id: '3', name: 'Simple Syrup', amount: 15, abv: 0, sugar: 9, acid: 0, bitter: 0, color: '#fffbeb' }
                        ]
                    }
                }));
                get().calculateStats();
            }
        }),
        {
            name: 'cocktail-storage',
        }
    )
);
