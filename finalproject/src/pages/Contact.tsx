import { useState } from "react";
import "./Contact.css";
interface FormData {
  name: string;
  email: string;
  message: string;
}

const Contact = () => {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    message: ""
  });

  return (
    <div className="page">
      <h1>Contact Us</h1>

      <input
        type="text"
        placeholder="Name"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
      />

      <input
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
      />

      <textarea
        placeholder="Message"
        value={form.message}
        onChange={e => setForm({ ...form, message: e.target.value })}
        
      />
      <button>Submit</button><br/>

      <img src="https://www.webfx.com/wp-content/uploads/2023/08/contact-us-page-example-20-prezi.png" alt="contact" />
    </div>
  );
};

export default Contact;