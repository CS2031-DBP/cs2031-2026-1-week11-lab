import { useState, useEffect } from 'react';
import type { Student, CreateStudentDto } from '../types';
import { getStudents, createStudent, deleteStudent } from '../api';

export function useStudents() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    getStudents()
      .then(data => {
        setStudents(data);
        setError(null);
      })
      .catch(() => setError('Error al cargar estudiantes'))
      .finally(() => setLoading(false));
  }, []);

  const addStudent = async (data: CreateStudentDto) => {
    const created = await createStudent(data);
    setStudents(prev => [...prev, created]);
    return created;
  };

  const removeStudent = async (id: number) => {
    await deleteStudent(id);
    setStudents(prev => prev.filter(s => s.id !== id));
  };

  const pushStudent = (student: Student) => {
    setStudents(prev => [...prev, student]);
  };

  return { students, loading, error, addStudent, removeStudent, pushStudent };
}
