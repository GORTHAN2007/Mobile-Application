import { useAuthStore } from '../src/store/authStore';
jest.mock('../src/services/storage', () => ({
    saveSession: jest.fn().mockResolvedValue(undefined),
    loadSession: jest.fn().mockResolvedValue(null),
    clearSession: jest.fn().mockResolvedValue(undefined),
}));
describe('authStore', () => {
    beforeEach(() => {
        useAuthStore.setState({ user: null, token: null, error: null, isLoading: false });
    });
    it('signs in with valid credentials', async () => {
        await useAuthStore.getState().signIn('alex@acme.dev', 'secret123');
        const state = useAuthStore.getState();
        expect(state.user?.email).toBe('alex@acme.dev');
        expect(state.token).toBeTruthy();
        expect(state.error).toBeNull();
    });
    it('sets error on invalid credentials', async () => {
        await useAuthStore.getState().signIn('bad', '123');
        const state = useAuthStore.getState();
        expect(state.user).toBeNull();
        expect(state.error).toBeTruthy();
    });
    it('clears session on signOut', async () => {
        await useAuthStore.getState().signIn('alex@acme.dev', 'secret123');
        await useAuthStore.getState().signOut();
        expect(useAuthStore.getState().user).toBeNull();
    });
});
