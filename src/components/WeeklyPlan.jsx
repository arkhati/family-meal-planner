import { useAppStore } from '../store/AppStore';
import MealSlot from './MealSlot';

export default function WeeklyPlan() {
    const { weeklyPlan, people, updateMeal } = useAppStore();

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const mealTypes = ['Lunch', 'Dinner'];

    return (
        <div className="plan-container">
            <div className="plan-header">
                <h2>Weekly Menu</h2>
                <p className="subtitle">Plan your meals for the week ahead</p>
            </div>

            <div className="plan-grid">
                <div className="grid-header"></div> {/* Empty corner for alignment */}
                {mealTypes.map(type => (
                    <div key={type} className="grid-header-col">{type}</div>
                ))}

                {days.map(day => (
                    <>
                        <div key={`${day}-label`} className="day-label">
                            <span className="day-name">{day}</span>
                        </div>
                        {mealTypes.map(type => {
                            const key = `${day}-${type}`;
                            const cellData = weeklyPlan[key];
                            return (
                                <MealSlot
                                    key={key}
                                    day={day}
                                    mealType={type}
                                    data={cellData}
                                    people={people}
                                    onUpdate={updateMeal}
                                />
                            );
                        })}
                    </>
                ))}
            </div>

            <style jsx="true">{`
        .plan-container {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          animation: fadeIn 0.5s ease-out;
        }
        
        .subtitle {
            margin: 0.5rem 0 0;
            color: var(--color-text-muted);
        }

        .plan-grid {
          display: grid;
          grid-template-columns: 120px repeat(2, 1fr); /* Label + 2 Columns */
          gap: 1rem;
          align-items: stretch;
        }

        .grid-header-col {
            text-align: center;
            font-weight: 600;
            color: var(--color-text-muted);
            text-transform: uppercase;
            letter-spacing: 0.1em;
            padding-bottom: 0.5rem;
        }

        .day-label {
          display: flex;
          align-items: center;
          font-weight: 700;
          color: var(--color-primary);
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 600px) {
            .plan-grid {
                grid-template-columns: 1fr; /* Stack everything on mobile */
                gap: 0.5rem;
            }
            
            .grid-header-col {
                display: none;
            }
            
            .day-label {
                background: var(--color-primary-light);
                padding: 0.5rem;
                border-radius: var(--radius-sm);
                justify-content: center;
                margin-top: 1rem;
            }
        }
      `}</style>
        </div>
    );
}
