import { create } from 'zustand';

interface AuthState {
    //Indicates whether the user is currently logged in
    isAuthenticated: boolean;

    //Stores the simulated authentication token
    token: string | null;

    //Stores the email of the logged in user
    userEmail: string | null;

    //Action that logs the user in
    login: (email: string) => void;

    //Action that logs the user out
    logout: () => void
}


export const useAuthStore = create<AuthState>((set) => ({
    //Initial auth state
    isAuthenticated: false,
    token: null,
    userEmail: null,

    //Generates a token and updates auth state
    login: (email) => {
        set({
            isAuthenticated: true,
            token: crypto.randomUUID(),
            userEmail: email
        });
    },

    //Clear auth info when the user logs out
    logout: () => {
        set({
            isAuthenticated: false,
            token: null,
            userEmail: null
        });
    }
}));