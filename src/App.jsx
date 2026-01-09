import { useState } from 'react';

function App() {
  const [formdata, setFormdata] = useState({
    name: '',
    email: '',
    Age: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted Data:', formdata);
    alert('Form Submitted Successfully ✅');
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="">Name : </label>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formdata.name}
          onChange={handleChange}
        />
        <br />
        <br />
        <label htmlFor="">Email : </label>
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={formdata.email}
          onChange={handleChange}
        />
        <br />
        <br />
        <label htmlFor="">Number : </label>
        <input
          name="Age"
          type="number"
          placeholder="Age"
          value={formdata.Age}
          onChange={handleChange}
        />
        <br />
        <br />
        <button type="submit">Submit</button>

        <h3>Live Data 👇</h3>
        <p>{JSON.stringify(formdata)}</p>
      </form>
    </div>
  );
}

export default App;
