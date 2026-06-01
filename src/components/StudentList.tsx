import type { Student } from '../types';

interface Props {
  students: Student[];
  selectedId: number | null;
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
}

export function StudentList({ students, selectedId, onSelect, onDelete }: Props) {
  if (students.length === 0) {
    return <p className="empty">No hay estudiantes registrados.</p>;
  }

  return (
    <ul className="student-list">
      {students.map(s => (
        <li key={s.id} className={`student-item${selectedId === s.id ? ' selected' : ''}`}>
          <button
            className="student-name-btn"
            onClick={() => onSelect(s.id)}
          >
            {s.firstname} {s.lastname}
          </button>
          <button
            className="btn-delete"
            onClick={() => onDelete(s.id)}
            aria-label={`Eliminar ${s.firstname}`}
          >
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}
