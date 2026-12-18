const weeks = 3;
const daysPerWeek = 5;
const rows = 18;

/** Fester Zustand eines Kästchens, damit das Muster bei jedem Laden gleich aussieht. */
function cellState(row: number, column: number): 'booked' | 'free' | 'open' {
  const value = (row * 7 + column * 3) % 11;
  if (value === 0 || value === 5) return 'booked';
  if (column > 11 && value % 3 === 0) return 'open';
  return 'free';
}

/** Bild auf der violetten Fläche: drei Wochen Buchungszeitraum, ein Kästchen je Schultag. */
export function LoginPattern() {
  return (
    <div className="auth-pattern">
      <div className="auth-pattern__grid" aria-hidden="true">
        {Array.from({ length: rows }, (_, row) => (
          <div key={row} className="auth-pattern__row">
            {Array.from({ length: weeks }, (_, week) => (
              <div key={week} className="auth-pattern__week">
                {Array.from({ length: daysPerWeek }, (_, day) => (
                  <span
                    key={day}
                    className={`auth-pattern__cell auth-pattern__cell--${cellState(row, week * daysPerWeek + day)}`}
                  />
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="t-ui auth-pattern__caption">Drei Wochen je Thema: ein Kästchen je Schultag</p>
    </div>
  );
}
