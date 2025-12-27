export default function PersonCard({ person }) {
    const getAvatarColor = (name) => {
        // Simple hash-like function to pick a color seeded by name length/char
        const hues = [250, 330, 160, 30, 200];
        const index = name.length % hues.length;
        return `hsl(${hues[index]}, 70%, 90%)`;
    };

    const getAvatarText = (name) => {
        const index = name.length % 5; // Use same index logic for text color roughly
        const hues = [250, 330, 160, 30, 200];
        return `hsl(${hues[index]}, 80%, 30%)`;
    }

    const bg = getAvatarColor(person.name);
    const color = getAvatarText(person.name);

    return (
        <div className="person-card glass-panel">
            <div className="avatar" style={{ backgroundColor: bg, color: color }}>
                {person.name.charAt(0).toUpperCase()}
            </div>
            <div className="details">
                <h3>{person.name}</h3>
                <div className="preferences">
                    <span className="pref-label">❤️ Preferences:</span>
                    <p>{person.preferences || "None specified"}</p>
                </div>
            </div>

            <style jsx="true">{`
        .person-card {
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          transition: transform 0.2s;
        }

        .person-card:hover {
          transform: translateY(-4px);
        }

        .avatar {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          font-weight: 700;
          flex-shrink: 0;
        }

        .details h3 {
          margin-bottom: 0.25rem;
          font-size: 1.25rem;
        }

        .preferences {
          font-size: 0.9rem;
          color: var(--color-text-muted);
        }

        .pref-label {
          font-weight: 500;
          margin-right: 0.25rem;
        }
        
        .preferences p {
            margin: 0;
            display: inline;
        }
      `}</style>
        </div>
    );
}
