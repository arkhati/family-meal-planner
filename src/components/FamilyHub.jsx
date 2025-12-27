import { useState } from 'react';
import { useAppStore } from '../store/AppStore';
import PersonCard from './PersonCard';

export default function FamilyHub() {
    const { people, addPerson } = useAppStore();
    const [isAdding, setIsAdding] = useState(false);
    const [newName, setNewName] = useState('');
    const [newPref, setNewPref] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (newName.trim()) {
            addPerson(newName, newPref);
            setNewName('');
            setNewPref('');
            setIsAdding(false);
        }
    };

    return (
        <div className="hub-container">
            <div className="section-header">
                <div>
                    <h2>Family Members</h2>
                    <p className="subtitle">Manage preferences and dietary needs</p>
                </div>
                <button className="btn-primary" onClick={() => setIsAdding(!isAdding)}>
                    {isAdding ? 'Cancel' : 'Add Member +'}
                </button>
            </div>

            {isAdding && (
                <form className="add-form glass-panel" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Name</label>
                        <input
                            className="input-field"
                            type="text"
                            placeholder="e.g. Alice"
                            value={newName}
                            onChange={e => setNewName(e.target.value)}
                            autoFocus
                        />
                    </div>
                    <div className="form-group">
                        <label>Dietary Preferences / Dislikes</label>
                        <input
                            className="input-field"
                            type="text"
                            placeholder="e.g. Vegetarian, No Mushrooms..."
                            value={newPref}
                            onChange={e => setNewPref(e.target.value)}
                        />
                    </div>
                    <div className="form-actions">
                        <button type="submit" className="btn-primary">Save Member</button>
                    </div>
                </form>
            )}

            <div className="people-grid">
                {people.map(person => (
                    <PersonCard key={person.id} person={person} />
                ))}
            </div>

            <style jsx="true">{`
        .hub-container {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          animation: fadeIn 0.5s ease-out;
        }

        .section-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .subtitle {
            margin: 0.5rem 0 0;
            color: var(--color-text-muted);
        }

        .add-form {
          padding: 2rem;
          display: grid;
          grid-template-columns: 1fr 1fr auto;
          gap: 1.5rem;
          align-items: end;
          animation: slideDown 0.3s ease-out;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-group label {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--color-text-muted);
        }

        .people-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @media (max-width: 768px) {
            .add-form {
                grid-template-columns: 1fr;
            }
        }
      `}</style>
        </div>
    );
}
