// Lightweight wrapper around global window.db or memory mock if needed
export const db = (window as any).db || {
  list: async (col: string, opts?: any) => [],
  query: async (col: string, opts?: any) => ({ rows: [], total: 0 }),
  get: async (col: string, id: string) => null,
  insert: async (col: string, data: any) => ({ id: Math.random().toString(), ...data }),
  update: async (col: string, id: string, patch: any) => ({ id, ...patch }),
  remove: async (col: string, id: string) => true,
  subscribe: (col: string, cb: Function) => () => {}
};

export const auth = (window as any).auth || {
  me: async () => ({ actorId: 'demo', role: 'member', user: null }),
  login: async (creds: any) => ({ user: null }),
  register: async (data: any) => ({ user: null }),
  logout: async () => {},
  listUsers: async () => [],
  listPurchases: async () => [],
  purchasePlan: async () => ({}),
  reviewPurchase: async () => ({}),
  setUserStatus: async () => ({}),
  listContent: async () => [],
  saveContent: async () => ({}),
  deleteContent: async () => ({}),
  uploadMedia: async () => ({})
};
