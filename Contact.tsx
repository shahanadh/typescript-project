import { useState } from "react";
import "./Contact.css";

interface FormData {
  email: string;
  password: string;
}

const Contact: React.FC = () => {
  const [form, setForm] = useState<FormData>({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Logged in with ${form.email}`);
    setForm({ email: "", password: "" });
  };

  return (
    <div className="contact-page">
      <h1>Login</h1>
      <p className="subtitle">Enter your credentials</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Contact;
