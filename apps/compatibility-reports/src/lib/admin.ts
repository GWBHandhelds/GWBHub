export const ADMIN_EMAIL = 'gwbhandhelds@gmail.com';
export const isAdmin = (email?: string | null) => (email ?? '').toLowerCase() === ADMIN_EMAIL;
export const gameKey = (name: string) => name.trim().toLowerCase();
