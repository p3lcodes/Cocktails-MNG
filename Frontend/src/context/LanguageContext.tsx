import React, { createContext, useContext, useState } from 'react';

type Language = 'en' | 'fr';

interface Translations {
    [key: string]: {
        en: string;
        fr: string;
    };
}

export const translations: Translations = {
    // Navigation
    discover: { en: 'Discover', fr: 'Découvrir' },
    create: { en: 'Create', fr: 'Créer' },
    collections: { en: 'Collections', fr: 'Collections' },
    profile: { en: 'Profile', fr: 'Profil' },
    privateReserve: { en: 'Private Reserve', fr: 'Réserve Privée' },
    access: { en: 'Access', fr: 'Accès' },
    addCocktail: { en: 'Add Cocktail', fr: 'Ajouter un Cocktail' },
    addMenu: { en: 'Add Menu', fr: 'Ajouter un Menu' },
    studioHubTitle: { en: 'Create', fr: 'Créer' },
    singleSpirit: { en: 'Search Cocktail', fr: 'Rechercher un Cocktail' },
    singleSpiritSub: { en: 'Find and save a new recipe.', fr: 'Trouver et enregistrer une recette.' },
    fullMenu: { en: 'Create Menu', fr: 'Créer un Menu' },
    fullMenuSub: { en: 'Design a new drink sequence.', fr: 'Concevoir une séquence de boissons.' },
    architecture: { en: 'Structure', fr: 'Structure' },
    flavorProfile: { en: 'Flavor', fr: 'Saveur' },
    glassware: { en: 'Glass', fr: 'Verre' },
    iceType: { en: 'Ice', fr: 'Glace' },
    searchPlaceHolder: { en: 'Search for a cocktail...', fr: 'Rechercher un cocktail...' },
    saveToBackup: { en: 'Save to Backend', fr: 'Enregistrer sur le Serveur' },
    syncing: { en: 'Saving...', fr: 'Enregistrement...' },
    savedSuccess: { en: 'Saved successfully!', fr: 'Enregistré avec succès !' },

    // Login
    pleaseLogin: { en: 'Please login', fr: 'Veuillez vous connecter' },
    identitySelect: { en: 'Identity Select', fr: 'Sélection d\'identité' },
    accessAs: { en: 'Access as', fr: 'Accès en tant que' },
    customProfile: { en: 'Custom Profile Access', fr: 'Accès profil personnalisé' },
    systemLogin: { en: 'System Login', fr: 'Connexion Système' },
    identifyYourself: { en: 'Identify yourself', fr: 'Identifiez-vous' },
    provideUsername: { en: 'Please provide a username', fr: 'Veuillez fournir un nom d\'utilisateur' },
    continueAccess: { en: 'Continue Access', fr: 'Continuer l\'accès' },
    backToRoles: { en: 'Back to Roles', fr: 'Retour aux rôles' },

    // Discover
    bonjour: { en: 'Bonjour', fr: 'Bonjour' },
    hospitalityEdition: { en: 'Spring Hospitality \'26', fr: 'Édition Hospitalité Printemps \'26' },
    cocktailStory: { en: '"Every cocktail tells a story. Let\'s design yours with the precision of a master sommelier."', fr: '"Chaque cocktail raconte une histoire. Concevons la vôtre avec la précision d\'un maître sommelier."' },
    startDesigning: { en: 'Start Designing', fr: 'Commencer la création' },
    expertChoice: { en: 'Le Choix de l\'Expert', fr: 'Le Choix de l\'Expert' },
    all: { en: 'All', fr: 'Tout' },
    sunsetLounge: { en: 'Sunset Lounge', fr: 'Salon Coucher de Soleil' },
    speakeasy: { en: 'Speakeasy', fr: 'Speakeasy' },
    brunchHub: { en: 'Brunch Hub', fr: 'Centre de Brunch' },
    energyBar: { en: 'Energy Bar', fr: 'Bar Énergétique' },
    gardenParty: { en: 'Garden Party', fr: 'Fête de Jardin' },
    ingredientsList: { en: 'Ingredients List', fr: 'Liste des Ingrédients' },
    narrative: { en: 'Bartender\'s Narrative', fr: 'Récit du Barman' },
    addToCollection: { en: 'Add to Collection', fr: 'Ajouter à la Collection' },
    shareRecipe: { en: 'Share Recipe', fr: 'Partager la Recette' },
    shareViaWhatsApp: { en: 'Share via WhatsApp', fr: 'Partager via WhatsApp' },
    shareViaEmail: { en: 'Share via Email', fr: 'Partager via Email' },
    barInventory: { en: 'Le Garde-Manger', fr: 'Le Garde-Manger' },
    inventorySub: { en: 'Search recipes by your current bar inventory', fr: 'Recherchez des recettes selon votre inventaire actuel' },
    archivePrivée: { en: 'Archive Privée', fr: 'Archive Privée' },
    archiveSub: { en: 'Exclusive repertoire of your signature masterpieces.', fr: 'Répertoire exclusif de vos chefs-d\'œuvre signature.' },
    noSavedRecipes: { en: 'No recipes saved in your private reserve yet.', fr: 'Aucune recette enregistrée dans votre réserve privée pour le moment.' },

    // Profile
    headOfOps: { en: 'Head of Operations', fr: 'Chef des Opérations' },
    principalMixologist: { en: 'Principal Mixologist', fr: 'Mixologue Principal' },
    chiefSommelier: { en: 'Chief Sommelier', fr: 'Sommelier en Chef' },
    designConnoisseur: { en: 'Design Connoisseur', fr: 'Connaisseur de Design' },
    curatedMenus: { en: 'Curated Menus', fr: 'Menus Organisés' },
    recipesArchived: { en: 'Recipes Archived', fr: 'Recettes Archivées' },
    masteryLevel: { en: 'Mastery Level', fr: 'Niveau de Maîtrise' },
    signatureCollection: { en: 'Signature Collection', fr: 'Collection Signature' },
    serviceHistory: { en: 'Service History', fr: 'Historique de Service' },
    accountPrefs: { en: 'Account Preferences', fr: 'Préférences du Compte' },
    closeSession: { en: 'Close Session', fr: 'Fermer la Session' },
    dawaTitle: { en: 'The Iconic Dawa', fr: 'Le Dawa Iconique' },
    nairobiTitle: { en: 'Nairobi Gin Punch', fr: 'Nairobi Gin Punch' },
    kenyanHeritage: { en: 'Kenyan Heritage Repertoire', fr: 'Répertoire du Patrimoine Kényan' }
};

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [language, setLanguageState] = useState<Language>(() => {
        return (localStorage.getItem('p3l_lang') as Language) || 'en';
    });

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        localStorage.setItem('p3l_lang', lang);
    };

    const t = (key: string) => {
        if (!translations[key]) return key;
        return translations[key][language];
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) throw new Error('useLanguage must be used within LanguageProvider');
    return context;
};
