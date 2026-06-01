import { useState } from 'react';
import type { Student } from '../types';
import { useStudents } from '../hooks/useStudents';
import { ThemeToggle } from '../components/ThemeToggle';
import { StudentList } from '../components/StudentList';
import { StudentDetail } from '../components/StudentDetail';
import { StudentForm } from '../components/StudentForm';

export function StudentsPage() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const { students, loading, error, pushStudent, removeStudent } = useStudents();

  const handleCreated = (student: Student) => {
    pushStudent(student);
    setSelectedId(student.id);
  };

  const handleDelete = async (id: number) => {
    try {
      await removeStudent(id);
      if (selectedId === id) setSelectedId(null);
    } catch {
      console.error('Error al eliminar estudiante');
    }
  };

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">Gestión de Estudiantes</h1>
        <ThemeToggle />
      </header>

      {loading && <p className="empty">Cargando estudiantes...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && (
        <div className="page-body">
          <aside className="sidebar card">
            <h2 className="section-title">Estudiantes</h2>
            <StudentList
              students={students}
              selectedId={selectedId}
              onSelect={setSelectedId}
              onDelete={handleDelete}
            />
          </aside>

          <main className="detail-area card">
            <StudentDetail studentId={selectedId} />
          </main>
        </div>
      )}

      <section className="form-section">
        <StudentForm onCreated={handleCreated} />
      </section>
    </div>
  );
}
