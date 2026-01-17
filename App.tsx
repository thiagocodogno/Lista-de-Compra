
import React, { useState, useCallback } from 'react';
import { ShoppingItem, User } from './types';
import ShoppingListItem from './components/ShoppingListItem';
import AddItemForm from './components/AddItemForm';
import UserSwitcher from './components/UserSwitcher';
import { HeaderCartIcon, CartIcon } from './components/icons/Icons';

// NOTE: This application simulates a shared list using local state.
// In a real-world scenario, you would replace the local `items` state
// with a real-time database like Firebase or Supabase to truly sync
// data between different devices. API calls would be made in the
// handler functions (handleAddItem, handleDeleteItem, handleToggleItem).

const App: React.FC = () => {
  const [items, setItems] = useState<ShoppingItem[]>([
    { id: '1', name: 'Leite', purchased: false, addedBy: 'Thiago' },
    { id: '2', name: 'Pão', purchased: true, addedBy: 'Thiago' },
    { id: '3', name: 'Ovos', purchased: false, addedBy: 'Fatima' },
  ]);
  const [currentUser, setCurrentUser] = useState<User>('Thiago');

  const handleAddItem = useCallback((name: string) => {
    if (name.trim() === '') return;
    const newItem: ShoppingItem = {
      id: Date.now().toString(),
      name: name.trim(),
      purchased: false,
      addedBy: currentUser,
    };
    // REAL-TIME: In a real app, you would send `newItem` to your backend here.
    setItems(prevItems => [newItem, ...prevItems]);
  }, [currentUser]);

  const handleDeleteItem = useCallback((id: string) => {
    // REAL-TIME: In a real app, you would send a request to delete the item with `id`.
    setItems(prevItems => prevItems.filter(item => item.id !== id));
  }, []);

  const handleToggleItem = useCallback((id: string) => {
    // REAL-TIME: In a real app, you would send a request to update the item's `purchased` status.
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, purchased: !item.purchased } : item
      )
    );
  }, []);

  return (
    <div className="bg-gray-900 text-gray-200 h-screen w-screen font-sans flex flex-col antialiased overflow-hidden">
      {/* Custom Header for iOS feel */}
      <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-700 z-20 sticky top-0">
        <div className="max-w-md mx-auto px-4">
          <div className="flex items-center justify-between h-20">
             <div className="flex items-center space-x-3">
                <HeaderCartIcon/>
                <h1 className="text-2xl font-bold text-gray-100">Lista de Compras</h1>
            </div>
          </div>
          <UserSwitcher currentUser={currentUser} setCurrentUser={setCurrentUser} />
        </div>
      </header>

      {/* Main content with scrollable list */}
      <main className="flex-1 overflow-y-auto pb-28">
        <div className="max-w-md mx-auto p-4">
          {items.length > 0 ? (
            <ul className="space-y-3">
              {items.map(item => (
                <ShoppingListItem
                  key={item.id}
                  item={item}
                  onDelete={handleDeleteItem}
                  onToggle={handleToggleItem}
                />
              ))}
            </ul>
          ) : (
            <div className="text-center py-20 px-4">
              <CartIcon/>
              <p className="mt-4 text-gray-400">Sua lista de compras está vazia.</p>
              <p className="text-sm text-gray-500">Adicione um item abaixo para começar.</p>
            </div>
          )}
        </div>
      </main>

      {/* Sticky Footer for adding items */}
      <footer className="fixed bottom-0 left-0 right-0 bg-gray-900/80 backdrop-blur-sm border-t border-gray-700 z-20">
        <div className="max-w-md mx-auto p-4">
          <AddItemForm onAddItem={handleAddItem} />
        </div>
      </footer>
    </div>
  );
};

export default App;
