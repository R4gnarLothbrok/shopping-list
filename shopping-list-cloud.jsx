import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Share2, LogOut, AlertCircle } from 'lucide-react';

const ShoppingListCloudApp = () => {
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [showNotification, setShowNotification] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [listCode, setListCode] = useState('');
  const [currentListCode, setCurrentListCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [firebaseReady, setFirebaseReady] = useState(false);

  // Initialize Firebase
  useEffect(() => {
    // Load Firebase from CDN
    if (!window.firebase) {
      const script1 = document.createElement('script');
      script1.src = 'https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js';
      script1.onload = () => {
        const script2 = document.createElement('script');
        script2.src = 'https://www.gstatic.com/firebasejs/9.23.0/firebase-database-compat.js';
        script2.src = 'https://www.gstatic.com/firebasejs/9.23.0/firebase-auth-compat.js';
        script2.onload = initializeFirebase;
        document.head.appendChild(script2);
      };
      document.head.appendChild(script1);
    } else {
      initializeFirebase();
    }
  }, []);

  const initializeFirebase = () => {
    const firebaseConfig = {
      apiKey: "AIzaSyDL_placeholder_key_replace_with_yours",
      authDomain: "shopping-list-sync.firebaseapp.com",
      projectId: "shopping-list-sync",
      databaseURL: "https://shopping-list-sync-default-rtdb.europe-west1.firebasedatabase.app",
      storageBucket: "shopping-list-sync.appspot.com",
      messagingSenderId: "123456789",
      appId: "1:123456789:web:abcdef123456"
    };

    if (window.firebase && !window.firebase.apps.length) {
      window.firebase.initializeApp(firebaseConfig);
      setFirebaseReady(true);
    }
  };

  // Load items from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('shoppingList');
    const savedCode = localStorage.getItem('listCode');
    const savedEmail = localStorage.getItem('userEmail');
    
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading list:', e);
      }
    }
    
    if (savedCode) {
      setCurrentListCode(savedCode);
      setListCode(savedCode);
    }
    
    if (savedEmail) {
      setEmail(savedEmail);
      setIsLoggedIn(true);
    }
  }, []);

  // Real-time sync with Firebase
  useEffect(() => {
    if (!firebaseReady || !isLoggedIn || !currentListCode) return;

    const db = window.firebase.database();
    const listRef = db.ref(`lists/${currentListCode}`);

    const unsubscribe = listRef.on('value', (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        setItems(data.items || []);
        localStorage.setItem('shoppingList', JSON.stringify(data.items || []));
      }
    }, (error) => {
      console.error('Firebase sync error:', error);
      showNotify('Sync error - using local copy');
    });

    return () => listRef.off('value', unsubscribe);
  }, [firebaseReady, isLoggedIn, currentListCode]);

  // Save items to Firebase
  useEffect(() => {
    if (!firebaseReady || !isLoggedIn || !currentListCode) return;

    const db = window.firebase.database();
    db.ref(`lists/${currentListCode}`).set({
      items: items,
      lastUpdated: new Date().toISOString()
    }).catch((error) => {
      console.error('Firebase write error:', error);
      showNotify('Could not sync - check connection');
    });
  }, [items, firebaseReady, isLoggedIn, currentListCode]);

  const vegetarianItems = [
    { name: 'Tomatoes', emoji: '🍅', category: 'vegetables' },
    { name: 'Carrots', emoji: '🥕', category: 'vegetables' },
    { name: 'Lettuce', emoji: '🥬', category: 'vegetables' },
    { name: 'Broccoli', emoji: '🥦', category: 'vegetables' },
    { name: 'Onions', emoji: '🧅', category: 'vegetables' },
    { name: 'Peppers', emoji: '🫑', category: 'vegetables' },
    { name: 'Cucumber', emoji: '🥒', category: 'vegetables' },
    { name: 'Mushrooms', emoji: '🍄', category: 'vegetables' },
    { name: 'Potatoes', emoji: '🥔', category: 'vegetables' },
    { name: 'Spinach', emoji: '🥬', category: 'vegetables' },
    { name: 'Garlic', emoji: '🧄', category: 'vegetables' },
    { name: 'Avocado', emoji: '🥑', category: 'fruits' },
    { name: 'Banana', emoji: '🍌', category: 'fruits' },
    { name: 'Apple', emoji: '🍎', category: 'fruits' },
    { name: 'Orange', emoji: '🍊', category: 'fruits' },
    { name: 'Strawberry', emoji: '🍓', category: 'fruits' },
    { name: 'Grapes', emoji: '🍇', category: 'fruits' },
    { name: 'Lemon', emoji: '🍋', category: 'fruits' },
    { name: 'Blueberry', emoji: '🫐', category: 'fruits' },
    { name: 'Watermelon', emoji: '🍉', category: 'fruits' },
    { name: 'Milk', emoji: '🥛', category: 'dairy' },
    { name: 'Cheese', emoji: '🧀', category: 'dairy' },
    { name: 'Yogurt', emoji: '🥑', category: 'dairy' },
    { name: 'Butter', emoji: '🧈', category: 'dairy' },
    { name: 'Bread', emoji: '🍞', category: 'staples' },
    { name: 'Rice', emoji: '🍚', category: 'staples' },
    { name: 'Pasta', emoji: '🍝', category: 'staples' },
    { name: 'Beans', emoji: '🫘', category: 'staples' },
    { name: 'Lentils', emoji: '🫘', category: 'staples' },
    { name: 'Nuts', emoji: '🥜', category: 'staples' },
    { name: 'Olive Oil', emoji: '🫒', category: 'pantry' },
    { name: 'Honey', emoji: '🍯', category: 'pantry' },
    { name: 'Coffee', emoji: '☕', category: 'pantry' },
    { name: 'Tea', emoji: '🫖', category: 'pantry' },
  ];

  const addItem = (itemName) => {
    const newItem = {
      id: Date.now(),
      name: itemName || inputValue,
      emoji: vegetarianItems.find(i => i.name.toLowerCase() === (itemName || inputValue).toLowerCase())?.emoji || '📦',
      completed: false,
    };

    if (newItem.name.trim()) {
      setItems([newItem, ...items]);
      setInputValue('');
      showNotify(`Added ${newItem.name}!`);
    }
  };

  const toggleItem = (id) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
    showNotify('Item removed');
  };

  const clearCompleted = () => {
    setItems(items.filter(item => !item.completed));
    showNotify('Completed items cleared');
  };

  const showNotify = (msg) => {
    setShowNotification(msg);
    setTimeout(() => setShowNotification(''), 2000);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (!window.firebase) {
        throw new Error('Firebase not ready. Please refresh the page.');
      }

      const auth = window.firebase.auth();
      const result = await auth.signInWithEmailAndPassword(email, password);
      
      // Generate a unique list code from user ID
      const code = result.user.uid.substring(0, 8).toUpperCase();
      setCurrentListCode(code);
      setListCode(code);
      
      localStorage.setItem('listCode', code);
      localStorage.setItem('userEmail', email);
      
      setIsLoggedIn(true);
      showNotify('Logged in successfully!');
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (!window.firebase) {
        throw new Error('Firebase not ready. Please refresh the page.');
      }

      const auth = window.firebase.auth();
      const result = await auth.createUserWithEmailAndPassword(email, password);
      
      const code = result.user.uid.substring(0, 8).toUpperCase();
      setCurrentListCode(code);
      setListCode(code);
      
      localStorage.setItem('listCode', code);
      localStorage.setItem('userEmail', email);
      
      setIsLoggedIn(true);
      showNotify('Account created! Share your list code with your wife.');
    } catch (err) {
      setError(err.message || 'Signup failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleJoinList = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!listCode.trim()) {
      setError('Please enter a list code');
      return;
    }

    // In a real app, you'd verify the code exists
    setCurrentListCode(listCode.toUpperCase());
    localStorage.setItem('listCode', listCode.toUpperCase());
    showNotify('Joined list! Now syncing...');
  };

  const handleLogout = () => {
    if (window.firebase) {
      window.firebase.auth().signOut();
    }
    setIsLoggedIn(false);
    setEmail('');
    setPassword('');
    setCurrentListCode('');
    setListCode('');
    setItems([]);
    localStorage.removeItem('userEmail');
    localStorage.removeItem('listCode');
    showNotify('Logged out');
  };

  const completedCount = items.filter(item => item.completed).length;
  const totalCount = items.length;

  // Login Screen
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="text-6xl mb-3">🛒</div>
              <h1 className="text-3xl font-bold text-green-700">Fresh List</h1>
              <p className="text-gray-500 mt-2">Shared shopping for vegetarians</p>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 flex gap-2">
                <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-lg border border-green-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-lg border border-green-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <button
                onClick={handleLogin}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 rounded-lg hover:shadow-lg transition-all font-semibold disabled:opacity-50"
              >
                {isLoading ? 'Logging in...' : 'Log In'}
              </button>

              <button
                onClick={handleSignup}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3 rounded-lg hover:shadow-lg transition-all font-semibold disabled:opacity-50"
              >
                {isLoading ? 'Creating account...' : 'Create Account'}
              </button>
            </div>

            <div className="my-6 relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Already have a list code?</span>
              </div>
            </div>

            <form onSubmit={handleJoinList} className="space-y-3">
              <input
                type="text"
                value={listCode}
                onChange={(e) => setListCode(e.target.value.toUpperCase())}
                placeholder="Enter list code (8 characters)"
                maxLength="8"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
              />
              <button
                type="submit"
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold transition-all"
              >
                Join Shared List
              </button>
            </form>

            <p className="text-xs text-gray-500 text-center mt-6">
              Your wife can create an account and use your list code to sync automatically
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Main App
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-green-100 shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="text-4xl">🛒</div>
              <div>
                <h1 className="text-2xl font-bold text-green-700">Fresh List</h1>
                <p className="text-xs text-gray-500">Code: <span className="font-mono font-bold">{currentListCode}</span></p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="text-gray-600 hover:text-red-600 transition-colors p-2"
              title="Log out"
            >
              <LogOut size={20} />
            </button>
          </div>

          {totalCount > 0 && (
            <div className="text-sm font-semibold text-gray-600 mb-3">
              {totalCount - completedCount} items left
            </div>
          )}

          {/* Quick Add */}
          <div className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addItem()}
              placeholder="Add item..."
              className="flex-1 px-4 py-3 rounded-lg border border-green-200 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white/50"
            />
            <button
              onClick={() => addItem()}
              className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-3 rounded-lg hover:shadow-lg transition-all active:scale-95"
            >
              <Plus size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        {items.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🥬</div>
            <p className="text-gray-500 text-lg">Your list is empty</p>
            <p className="text-gray-400 text-sm mt-2">Add items from below or use quick add!</p>
          </div>
        ) : (
          <>
            {/* Items List */}
            <div className="space-y-2 mb-8">
              {items.map((item) => (
                <div
                  key={item.id}
                  className={`flex items-center gap-3 p-4 rounded-lg transition-all ${
                    item.completed
                      ? 'bg-gray-100 opacity-60'
                      : 'bg-white border border-green-100 hover:shadow-md'
                  }`}
                >
                  <button
                    onClick={() => toggleItem(item.id)}
                    className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      item.completed
                        ? 'bg-green-500 border-green-500'
                        : 'border-gray-300 hover:border-green-500'
                    }`}
                  >
                    {item.completed && <span className="text-white">✓</span>}
                  </button>
                  
                  <span className="text-2xl flex-shrink-0">{item.emoji}</span>
                  
                  <span
                    className={`flex-1 text-lg ${
                      item.completed
                        ? 'text-gray-500 line-through'
                        : 'text-gray-800 font-medium'
                    }`}
                  >
                    {item.name}
                  </span>
                  
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="flex-shrink-0 text-gray-400 hover:text-red-500 transition-colors p-1"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            {completedCount > 0 && (
              <div className="flex gap-2 mb-8">
                <button
                  onClick={clearCompleted}
                  className="flex-1 py-3 px-4 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold transition-all"
                >
                  Clear {completedCount} completed
                </button>
              </div>
            )}
          </>
        )}

        {/* Quick Add Categories */}
        <div className="mt-12">
          <h2 className="text-lg font-bold text-gray-700 mb-4">Quick Add Vegetables</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-8">
            {vegetarianItems.filter(i => i.category === 'vegetables').map((item) => (
              <button
                key={item.name}
                onClick={() => addItem(item.name)}
                className="p-3 rounded-lg bg-white border border-green-100 hover:bg-green-50 transition-all active:scale-95 text-sm font-medium text-gray-700"
              >
                <div className="text-2xl mb-1">{item.emoji}</div>
                {item.name}
              </button>
            ))}
          </div>

          <h2 className="text-lg font-bold text-gray-700 mb-4">Quick Add Fruits</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-8">
            {vegetarianItems.filter(i => i.category === 'fruits').map((item) => (
              <button
                key={item.name}
                onClick={() => addItem(item.name)}
                className="p-3 rounded-lg bg-white border border-orange-100 hover:bg-orange-50 transition-all active:scale-95 text-sm font-medium text-gray-700"
              >
                <div className="text-2xl mb-1">{item.emoji}</div>
                {item.name}
              </button>
            ))}
          </div>

          <h2 className="text-lg font-bold text-gray-700 mb-4">Quick Add Dairy & Staples</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-8">
            {vegetarianItems.filter(i => ['dairy', 'staples', 'pantry'].includes(i.category)).map((item) => (
              <button
                key={item.name}
                onClick={() => addItem(item.name)}
                className="p-3 rounded-lg bg-white border border-blue-100 hover:bg-blue-50 transition-all active:scale-95 text-sm font-medium text-gray-700"
              >
                <div className="text-2xl mb-1">{item.emoji}</div>
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Notification Toast */}
      {showNotification && (
        <div className="fixed bottom-4 left-4 right-4 max-w-2xl mx-auto bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg text-sm font-semibold animate-pulse">
          {showNotification}
        </div>
      )}
    </div>
  );
};

export default ShoppingListCloudApp;
