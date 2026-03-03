import axios from 'axios';

/**
 * P3L SDK - Integration logic for P3L Ecosystem
 */
export const P3L_SDK = {
    /**
     * Attempts to validate an SSO ticket against the P3L Portal
     */
    validateSSO: async (ticket: string, portalApiUrl: string) => {
        try {
            const response = await axios.post(`${portalApiUrl}/api/sso/validate-ticket`, { ticket });
            return response.data;
        } catch (error) {
            console.error('[P3L SDK] SSO Validation failed:', error);
            return { valid: false, message: 'SSO Gateway connection failed' };
        }
    },

    /**
     * Standard Login against the local backend
     */
    login: async (backendUrl: string, credentials: any) => {
        try {
            const response = await axios.post(`${backendUrl}/login`, credentials);
            return response.data;
        } catch (error) {
            console.error('[P3L SDK] Login failed:', error);
            throw error;
        }
    },

    /**
     * Navigation helper
     */
    portalUrl: import.meta.env.VITE_P3L_API_URL || 'http://localhost:5173'
};
