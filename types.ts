
export interface ShoppingItem {
  id: string;
  name: string;
  purchased: boolean;
  addedBy: User;
}

export type User = 'Thiago' | 'Fatima';
