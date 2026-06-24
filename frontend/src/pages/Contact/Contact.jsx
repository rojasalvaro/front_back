/**
 * pages/Contact/Contact.jsx
 * Página de contacto con formulario validado y conexión al backend
 */

import React, { useState } from 'react';
import { sendContactForm } from '../../services/contactService';
import styles from './Contact.module.css';

// Validación del lado del cliente
const validate = (fields) => {
  const errors = {};

  if (!fields.nombre.trim()) {
    errors.nombre = 'El nombre es obligatorio';
  } else if (fields.nombre.trim().length < 2) {
    errors.nombre = 'El nombre debe tener al menos 2 caracteres';
  }

  if (!fields.email.trim()) {
    errors.email = 'El email es obligatorio';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Ingresa un email válido';
  }

  if (!fields.mensaje.trim()) {
    errors.mensaje = 'El mensaje es obligatorio';
  } else if (fields.mensaje.trim().length < 10) {
    errors.mensaje = 'El mensaje debe tener al menos 10 caracteres';
  } else if (fields.mensaje.trim().length > 1000) {
    errors.mensaje = 'El mensaje no puede superar los 1000 caracteres';
  }

  return errors;
};

// Estado inicial del formulario
const INITIAL_FORM = { nombre: '', email: '', mensaje: '' };

function Contact() {
  // ─── Estado ────────────────────────────────────────────────────────────────
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState('');

  // ─── Handlers ──────────────────────────────────────────────────────────────

  // Actualizar campo y limpiar error al escribir
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Enviar formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    // Validar en el cliente primero
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setLoading(true);
      // Llamar al servicio que hace la petición al backend
      await sendContactForm(formData);
      setSubmitted(true);
      setFormData(INITIAL_FORM);
    } catch (err) {
      setServerError(err.message || 'Ocurrió un error. Por favor, inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  // ─── Renderizado ────────────────────────────────────────────────────────────
  return (
    <div className={styles.contactPage}>

      {/* ─── Hero ─────────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroOrb}></div>
        <div className={styles.container}>
          <div className={styles.heroTag}>Hablemos</div>
          <h1 className={styles.heroTitle}>
            ¿Tienes un proyecto en <span className={styles.gradient}>mente</span>?
          </h1>
          <p className={styles.heroDesc}>
            Estamos listos para escucharte. Completa el formulario y te
            respondemos en menos de 24 horas.
          </p>
        </div>
      </section>

      {/* ─── Sección principal ─────────────────────────────────────── */}
      <section className={styles.mainSection}>
        <div className={styles.container}>
          <div className={styles.grid}>

            {/* ─── Info cards ─────────────────────── */}
            <div className={styles.infoCol}>
              <div className={styles.infoTitle}>Información de contacto</div>

              {[
                { icon: '📍', title: 'Ubicación', text: 'Buenos Aires, Argentina' },
                { icon: '📧', title: 'Email', text: 'hola@devstudio.com' },
                { icon: '📞', title: 'Teléfono', text: '+54 11 1234-5678' },
                { icon: '🕐', title: 'Horario', text: 'Lun–Vie: 9:00–18:00 ART' },
              ].map((item) => (
                <div key={item.title} className={styles.infoCard}>
                  <div className={styles.infoIcon}>{item.icon}</div>
                  <div>
                    <div className={styles.infoCardTitle}>{item.title}</div>
                    <div className={styles.infoCardText}>{item.text}</div>
                  </div>
                </div>
              ))}

              <div className={styles.responseTime}>
                <div className={styles.rtDot}></div>
                <span>Tiempo de respuesta promedio: <strong>2-4 horas</strong></span>
              </div>
            </div>

            {/* ─── Formulario ─────────────────────────── */}
            <div className={styles.formCol}>

              {/* Estado de éxito */}
              {submitted ? (
                <div className={styles.successState}>
                  <div className={styles.successIcon}>🎉</div>
                  <h2 className={styles.successTitle}>¡Mensaje enviado!</h2>
                  <p className={styles.successDesc}>
                    Recibimos tu mensaje correctamente. Nuestro equipo
                    te contactará en menos de 24 horas.
                  </p>
                  <button
                    className={styles.btnPrimary}
                    onClick={() => setSubmitted(false)}
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form
                  id="contact-form"
                  className={styles.form}
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <h2 className={styles.formTitle}>Envíanos un mensaje</h2>

                  {/* Error del servidor */}
                  {serverError && (
                    <div className={styles.serverError}>
                      <span>⚠️</span> {serverError}
                    </div>
                  )}

                  {/* Campo: Nombre */}
                  <div className={`${styles.field} ${errors.nombre ? styles.fieldError : ''}`}>
                    <label htmlFor="nombre" className={styles.label}>
                      Nombre completo <span className={styles.required}>*</span>
                    </label>
                    <input
                      id="nombre"
                      type="text"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      placeholder="Ej: Juan García"
                      className={styles.input}
                      disabled={loading}
                      autoComplete="name"
                    />
                    {errors.nombre && (
                      <span className={styles.errorMsg}>{errors.nombre}</span>
                    )}
                  </div>

                  {/* Campo: Email */}
                  <div className={`${styles.field} ${errors.email ? styles.fieldError : ''}`}>
                    <label htmlFor="email" className={styles.label}>
                      Email <span className={styles.required}>*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="juan@empresa.com"
                      className={styles.input}
                      disabled={loading}
                      autoComplete="email"
                    />
                    {errors.email && (
                      <span className={styles.errorMsg}>{errors.email}</span>
                    )}
                  </div>

                  {/* Campo: Mensaje */}
                  <div className={`${styles.field} ${errors.mensaje ? styles.fieldError : ''}`}>
                    <label htmlFor="mensaje" className={styles.label}>
                      Mensaje <span className={styles.required}>*</span>
                    </label>
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      value={formData.mensaje}
                      onChange={handleChange}
                      placeholder="Cuéntanos sobre tu proyecto, necesidades y cualquier detalle relevante..."
                      className={styles.textarea}
                      rows={5}
                      disabled={loading}
                    />
                    <div className={styles.charCount}>
                      <span className={errors.mensaje ? styles.charError : ''}>
                        {formData.mensaje.length}
                      </span>/1000
                    </div>
                    {errors.mensaje && (
                      <span className={styles.errorMsg}>{errors.mensaje}</span>
                    )}
                  </div>

                  {/* Botón de envío */}
                  <button
                    id="submit-contact"
                    type="submit"
                    className={styles.btnPrimary}
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className={styles.spinner}></span>
                        Enviando...
                      </>
                    ) : (
                      <>Enviar mensaje →</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Contact;
