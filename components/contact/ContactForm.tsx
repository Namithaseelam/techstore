"use client";

import { useRef, useState } from "react";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialValues: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);

  const [formData, setFormData] = useState<ContactFormData>(initialValues);

  const [success, setSuccess] = useState(false);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    console.log(formData);

    setSuccess(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    formRef.current?.reset();

    window.setTimeout(() => {
      setSuccess(false);
    }, 3000);
  };

  return (
    <>
      {success && (
        <div className="alert alert-success">
          Thank you! Your message has been submitted successfully.
        </div>
      )}

      <form ref={formRef} onSubmit={handleSubmit} autoComplete="off">
        <div className="mb-3">
          <label className="form-label">Full Name</label>

          <input
            type="text"
            name="name"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
            autoComplete="off"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>

          <input
            type="email"
            name="email"
            className="form-control"
            value={formData.email}
            onChange={handleChange}
            autoComplete="off"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Subject</label>

          <input
            type="text"
            name="subject"
            className="form-control"
            value={formData.subject}
            onChange={handleChange}
            autoComplete="off"
            required
          />
        </div>

        <div className="mb-4">
          <label className="form-label">Message</label>

          <textarea
            rows={5}
            name="message"
            className="form-control"
            value={formData.message}
            onChange={handleChange}
            required
          />
        </div>

        <button className="btn btn-primary" type="submit">
          Send Message
        </button>
      </form>
    </>
  );
}
