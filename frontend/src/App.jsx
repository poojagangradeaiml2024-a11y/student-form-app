import { useEffect, useState } from "react";

const API_URL = "/api/students";

const sections = [
  {
    title: "1. Personal Details",
    fields: [
      { name: "name", label: "Full Name" },
      { name: "fatherName", label: "Father's Name" },
      { name: "gender", label: "Gender", options: ["Female", "Male", "Other"] },
      { name: "dob", label: "Date of Birth", type: "date" },
    ],
  },
  {
    title: "2. Academic Details",
    fields: [
      { name: "rollNo", label: "Roll Number" },
      { name: "course", label: "Course", options: ["B.Tech AIML", "B.Tech CSE", "BCA", "MCA", "Other"] },
      { name: "semester", label: "Semester", options: ["1", "2", "3", "4", "5", "6", "7", "8"] },
    ],
  },
  {
    title: "3. Contact Details",
    fields: [
      { name: "email", label: "Email", type: "email", placeholder: "name@example.com" },
      { name: "phone", label: "Mobile Number", pattern: "[0-9]{10}", title: "10 digit number likho", placeholder: "10 digits" },
      { name: "address", label: "Address", wide: true },
      { name: "city", label: "City" },
      { name: "state", label: "State" },
      { name: "pincode", label: "PIN Code", pattern: "[0-9]{6}", title: "6 digit PIN likho", placeholder: "6 digits" },
    ],
  },
];

const emptyForm = Object.fromEntries(
  sections.flatMap((s) => s.fields.map((f) => [f.name, ""]))
);

export default function App() {
  const [form, setForm] = useState(emptyForm);
  const [students, setStudents] = useState([]);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setStudents)
      .catch(() => setMessage({ type: "error", text: "Server se connect nahi ho paaya." }));
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage(null);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) return setMessage({ type: "error", text: data.message });
      setStudents([data, ...students]);
      setForm(emptyForm);
      setMessage({ type: "success", text: "Registration successful!" });
    } catch {
      setMessage({ type: "error", text: "Data send nahi hua." });
    }
  }

  return (
    <>
      <header>
        <h1>Student Registration Portal</h1>
        <p>Admission Form</p>
      </header>

      <main>
        <form className="card" onSubmit={handleSubmit}>
          <div className="note">
            <strong>Instructions</strong>
            <ul>
              <li>Sabhi fields bharna zaroori hai.</li>
              <li>Naam documents ke according likhein.</li>
              <li>Mobile number 10 digit aur PIN code 6 digit ka ho.</li>
              <li>Har student ka Roll Number alag hona chahiye.</li>
            </ul>
          </div>

          {sections.map((section) => (
            <fieldset key={section.title}>
              <legend>{section.title}</legend>
              <div className="grid">
                {section.fields.map(({ label, options, wide, ...props }) => (
                  <label key={props.name} className={wide ? "wide" : ""}>
                    <span>{label} <b>*</b></span>
                    {options ? (
                      <select name={props.name} value={form[props.name]} onChange={handleChange} required>
                        <option value="">Select</option>
                        {options.map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    ) : (
                      <input {...props} value={form[props.name]} onChange={handleChange} required />
                    )}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}

          <div className="buttons">
            <button type="button" className="secondary" onClick={() => setForm(emptyForm)}>Reset</button>
            <button type="submit">Submit Form</button>
          </div>
          {message && <p className={message.type}>{message.text}</p>}
        </form>

        <section className="card">
          <h2>Registered Students ({students.length})</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th><th>Roll No</th><th>Course</th><th>Sem</th>
                  <th>Gender</th><th>Mobile</th><th>City</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s._id}>
                    <td>{s.name}</td><td>{s.rollNo}</td><td>{s.course}</td><td>{s.semester}</td>
                    <td>{s.gender}</td><td>{s.phone}</td><td>{s.city}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
}