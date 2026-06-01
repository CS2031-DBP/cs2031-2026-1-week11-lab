import { useState, useEffect } from 'react';
import type { Student, Course } from '../types';
import { getStudent, getStudentCourses } from '../api';

interface Props {
  studentId: number | null;
}

export function StudentDetail({ studentId }: Props) {
  const [student, setStudent] = useState<Student | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (studentId === null) {
      setStudent(null);
      setCourses([]);
      setError(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    Promise.all([getStudent(studentId), getStudentCourses(studentId)])
      .then(([studentData, coursesData]) => {
        if (!cancelled) {
          setStudent(studentData);
          setCourses(coursesData);
        }
      })
      .catch(() => {
        if (!cancelled) setError('Error al cargar los datos del estudiante');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [studentId]);

  if (studentId === null) {
    return <p className="empty">Selecciona un estudiante</p>;
  }

  if (loading) {
    return <p className="empty">Cargando...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  if (!student) {
    return null;
  }

  return (
    <div className="student-detail">
      <h2 className="detail-name">{student.firstname} {student.lastname}</h2>
      <div className="detail-fields">
        <div className="detail-row">
          <span className="detail-label">Email:</span>
          <span>{student.email}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Teléfono:</span>
          <span>{student.phone}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Edad:</span>
          <span>{student.age}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Descripción:</span>
          <span>{student.description}</span>
        </div>
      </div>

      <h3 className="courses-title">Cursos matriculados</h3>
      {courses.length === 0 ? (
        <p className="empty">Sin cursos matriculados.</p>
      ) : (
        <ul className="course-list">
          {courses.map(c => (
            <li key={c.id} className="course-item">
              <span className="course-name">{c.name}</span>
              <span className="course-credits">{c.credits} créditos</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
