import { useState } from 'react';
import { useAppStore } from '../store/AppStore';

export default function GroceryList() {
    const { groceryList, addToGroceryList, toggleGroceryItem, removeGroceryItem } = useAppStore();
    const [newItem, setNewItem] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (newItem.trim()) {
            addToGroceryList(newItem.trim());
            setNewItem('');
        }
    };

    const activeItems = groceryList.filter(i => !i.completed);
    const completedItems = groceryList.filter(i => i.completed);

    return (
        <div className="grocery-container">
            <div className="section-header">
                <h2>Grocery List</h2>
                <p className="subtitle">Don't forget the essentials!</p>
            </div>

            <form className="add-grocery glass-panel" onSubmit={handleSubmit}>
                <input
                    className="input-field"
                    placeholder="Add item (e.g. Milk, Eggs)..."
                    value={newItem}
                    onChange={e => setNewItem(e.target.value)}
                />
                <button type="submit" className="btn-primary">Add</button>
            </form>

            <div className="list-section">
                <h3>Items to Buy ({activeItems.length})</h3>
                <div className="item-list">
                    {activeItems.map(item => (
                        <GroceryItem
                            key={item.id}
                            item={item}
                            onToggle={() => toggleGroceryItem(item.id)}
                            onRemove={() => removeGroceryItem(item.id)}
                        />
                    ))}
                    {activeItems.length === 0 && <p className="empty-message">Your list is empty!</p>}
                </div>
            </div>

            {completedItems.length > 0 && (
                <div className="list-section completed">
                    <h3>Completed ({completedItems.length})</h3>
                    <div className="item-list">
                        {completedItems.map(item => (
                            <GroceryItem
                                key={item.id}
                                item={item}
                                onToggle={() => toggleGroceryItem(item.id)}
                                onRemove={() => removeGroceryItem(item.id)}
                            />
                        ))}
                    </div>
                </div>
            )}

            <style jsx="true">{`
        .grocery-container {
            display: flex;
            flex-direction: column;
            gap: 2rem;
            max-width: 800px;
            margin: 0 auto;
            width: 100%;
            animation: fadeIn 0.5s ease-out;
        }
        
        .subtitle {
            margin: 0.5rem 0 0;
            color: var(--color-text-muted);
        }

        .add-grocery {
            padding: 1rem;
            display: grid;
            grid-template-columns: 1fr auto;
            gap: 1rem;
        }

        .list-section h3 {
            margin-bottom: 1rem;
            font-size: 1rem;
            color: var(--color-text-muted);
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }
        
        .list-section.completed {
            opacity: 0.6;
        }

        .item-list {
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
        }
        
        .empty-message {
            color: var(--color-text-muted);
            font-style: italic;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
        </div>
    );
}

function GroceryItem({ item, onToggle, onRemove }) {
    return (
        <div className={`grocery-item glass-panel ${item.completed ? 'is-completed' : ''}`}>
            <label className="checkbox-wrapper">
                <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={onToggle}
                />
                <span className="custom-checkbox"></span>
                <span className="item-name">{item.name}</span>
            </label>
            <button className="remove-btn" onClick={onRemove} title="Remove item">✕</button>

            <style jsx="true">{`
        .grocery-item {
          padding: 0.75rem 1rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: all 0.2s;
        }

        .grocery-item:hover {
            transform: translateX(4px);
        }

        .checkbox-wrapper {
          display: flex;
          align-items: center;
          gap: 1rem;
          cursor: pointer;
          flex: 1;
        }

        .checkbox-wrapper input {
          display: none;
        }

        .custom-checkbox {
          width: 20px;
          height: 20px;
          border: 2px solid var(--color-primary);
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s;
        }

        .checkbox-wrapper input:checked + .custom-checkbox {
          background: var(--color-primary);
        }

        .checkbox-wrapper input:checked + .custom-checkbox::after {
          content: '✓';
          color: white;
          font-size: 0.8rem;
          font-weight: 900;
        }

        .item-name {
            font-weight: 500;
            transition: color 0.2s;
        }

        .is-completed .item-name {
            text-decoration: line-through;
            color: var(--color-text-muted);
        }

        .remove-btn {
            color: var(--color-text-muted);
            font-size: 1.25rem;
            padding: 0.5rem;
            opacity: 0.5;
            transition: opacity 0.2s;
        }

        .remove-btn:hover {
            opacity: 1;
            color: #ff4d4f;
        }
      `}</style>
        </div>
    );
}
