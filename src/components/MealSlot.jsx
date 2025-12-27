import { useState } from 'react';

export default function MealSlot({ day, mealType, data, people, onUpdate }) {
    const [isEditing, setIsEditing] = useState(false);
    const [dish, setDish] = useState(data?.dish || '');
    const [assignedId, setAssignedId] = useState(data?.assignedToId || '');

    const handleSave = () => {
        onUpdate(day, mealType, dish, assignedId);
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <div className="meal-slot editing glass-panel">
                <input
                    autoFocus
                    className="input-field"
                    placeholder="Dish name..."
                    value={dish}
                    onChange={e => setDish(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSave()}
                />
                <select
                    className="input-field"
                    value={assignedId}
                    onChange={e => setAssignedId(e.target.value)}
                >
                    <option value="">Assign to...</option>
                    {people.map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                </select>
                <div className="slot-actions">
                    <button className="btn-small save" onClick={handleSave}>✓</button>
                    <button className="btn-small cancel" onClick={() => setIsEditing(false)}>✕</button>
                </div>
                <style jsx="true">{`
            .meal-slot.editing {
                border: 2px solid var(--color-primary);
                padding: 1rem;
                display: flex;
                flex-direction: column;
                gap: 0.5rem;
                position: relative;
                z-index: 10;
            }
            .slot-actions {
                display: flex;
                gap: 0.5rem;
                justify-content: flex-end;
            }
            .btn-small {
                width: 28px;
                height: 28px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 0.8rem;
                transition: transform 0.1s;
            }
            .btn-small:hover {
                transform: scale(1.1);
            }
            .save { background: var(--color-accent); color: white; }
            .cancel { background: #eee; color: #666; }
        `}</style>
            </div>
        );
    }

    const assignedPerson = people.find(p => p.id === data?.assignedToId);

    return (
        <div className="meal-slot glass-panel" onClick={() => setIsEditing(true)}>
            <div className="slot-header">
                <span className="meal-type">{mealType}</span>
                {assignedPerson && (
                    <span className="assignee-badge" title={`Assigned to ${assignedPerson.name}`}>
                        {assignedPerson.name.charAt(0)}
                    </span>
                )}
            </div>

            {data?.dish ? (
                <div className="dish-name">{data.dish}</div>
            ) : (
                <div className="empty-state">+ Plan Meal</div>
            )}

            <style jsx="true">{`
        .meal-slot {
          padding: 1rem;
          min-height: 100px;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          flex-direction: column;
        }

        .meal-slot:hover {
          border-color: var(--color-primary);
          background: rgba(255, 255, 255, 0.9);
        }

        .slot-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }

        .meal-type {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--color-text-muted);
          font-weight: 600;
        }
        
        .assignee-badge {
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: var(--color-primary-light);
            color: var(--color-primary-dark);
            font-size: 0.7rem;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 700;
        }

        .dish-name {
          font-weight: 600;
          font-size: 1.1rem;
          color: var(--color-text-main);
          margin-top: auto;
          margin-bottom: auto;
        }

        .empty-state {
          color: var(--color-text-muted);
          font-size: 0.9rem;
          margin-top: auto;
          margin-bottom: auto;
          font-style: italic;
        }
      `}</style>
        </div>
    );
}
