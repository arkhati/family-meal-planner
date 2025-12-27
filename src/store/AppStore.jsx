import { createContext, useState, useEffect, useContext } from 'react';

const AppContext = createContext();

const STORAGE_KEY = 'family_meal_planner_data';

const INITIAL_DATA = {
  people: [
    { id: '1', name: 'Dad', preferences: 'No cilantro' },
    { id: '2', name: 'Mom', preferences: 'Vegetarian' }
  ],
  weeklyPlan: {}, // Key: "day-mealTime", Value: { dish: "Pasta", assignedTo: "1" }
  groceryList: []
};

export function AppProvider({ children }) {
  const [state, setState] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addPerson = (name, preferences) => {
    const newPerson = { id: crypto.randomUUID(), name, preferences };
    setState(prev => ({
      ...prev,
      people: [...prev.people, newPerson]
    }));
  };

  const updateMeal = (day, mealType, dish, assignedToId) => {
    const key = `${day}-${mealType}`;
    setState(prev => ({
      ...prev,
      weeklyPlan: {
        ...prev.weeklyPlan,
        [key]: { dish, assignedToId }
      }
    }));
  };

  const addToGroceryList = (item) => {
    const newItem = { id: crypto.randomUUID(), name: item, completed: false };
    setState(prev => ({
      ...prev,
      groceryList: [...prev.groceryList, newItem]
    }));
  };
  
  const toggleGroceryItem = (id) => {
    setState(prev => ({
      ...prev,
      groceryList: prev.groceryList.map(item => 
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    }));
  };

  const removeGroceryItem = (id) => {
      setState(prev => ({
          ...prev,
          groceryList: prev.groceryList.filter(item => item.id !== id)
      }));
  }

  return (
    <AppContext.Provider value={{ 
      people: state.people, 
      weeklyPlan: state.weeklyPlan, 
      groceryList: state.groceryList,
      addPerson,
      updateMeal,
      addToGroceryList,
      toggleGroceryItem,
      removeGroceryItem
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppStore() {
  return useContext(AppContext);
}
