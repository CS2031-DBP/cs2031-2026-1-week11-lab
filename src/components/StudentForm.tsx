import { useState } from 'react';
import type { Student, CreateStudentDto } from '../types';
import { createStudent } from '../api';

interface Props {
  onCreated: (student: Student) => void;
}

const emptyForm: CreateStudentDto = {
  firstname: '',
  lastname: '',
  email: '',
  phone: '',
  age: 0,
  description: '',
  password: '',
};

export function StudentForm({ onCreated }: Props) {
  const [form, setForm] = useState<CreateStudentDto>(emptyForm);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: name === 'age' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    setApiError(null);

    const { firstname, lastname, email, phone, age, description, password } = form;
    if (!firstname || !lastname || !email || !phone || age < 1 || !description || !password) {
      setValidationError('Todos los campos son obligatorios.');
      return;
    }

    setSubmitting(true);
    try {
      const student = await createStudent(form);
      onCreated(student);
      setForm(emptyForm);
    } catch {
      setApiError('Error al crear el estudiante. Verifica los datos e intenta de nuevo.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="student-form card" onSubmit={handleSubmit} noValidate>
      <h3 className="form-title">Nuevo Estudiante</h3>

      {validationError && <p className="error">{validationError}</p>}
      {apiError && <p className="error">{apiError}</p>}

      <div className="form-group">
        <label htmlFor="firstname">Nombre</label>
        <input
          id="firstname"
          name="firstname"
          type="text"
          value={form.firstname}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="lastname">Apellido</label>
        <input
          id="lastname"
          name="lastname"
          type="text"
          value={form.lastname}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="phone">Teléfono</label>
        <input
          id="phone"
          name="phone"
          type="text"
          value={form.phone}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="age">Edad</label>
        <input
          id="age"
          name="age"
          type="number"
          min={1}
          value={form.age === 0 ? '' : form.age}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Descripción</label>
        <textarea
          id="description"
          name="description"
          rows={3}
          value={form.description}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="password">Contraseña</label>
        <input
          id="password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
        />
      </div>

      <button type="submit" className="btn-primary" disabled={submitting}>
        {submitting ? 'Guardando...' : 'Crear estudiante'}
      </button>
    </form>
  );
}
