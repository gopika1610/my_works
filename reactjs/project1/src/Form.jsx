import {useState} from 'react'

function Form() {
    const [formData, setFormData] = useState({
    name:"",
    email:"",
    password:"",

  });
  const change = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  const submit = (e) => {
    // e.preventDefault();
    console.log("Form submitted:", formData);
    alert(`Form Submitted\nName:${formData.name}\nEmail:${formData.email}`);
  };
  return (
    <div>
       <h1>Form</h1>
      <form onSubmit={submit}>

        <label>name:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={change}
          />
        </label>
        <br></br>
        <br></br>
        <label>email:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={change}
          />
        </label>
        <br></br>
        <br></br>
        <label>password
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={change} />
        </label>
        <br></br>
        <br></br>
        <br></br>
        <label>
          submit:
          <input type="submit" value="submit" />
        </label>

      </form>
    </div>
  )
}

export default Form
