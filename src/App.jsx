import { useState } from "react";

function App() {

  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");


  const handleAddEmployee = () => {

    if (editId === null) {

      const newEmployee = {
        id: employees.length + 1,
        name: name,
        email: email,
        department: department
      };

      setEmployees([...employees, newEmployee]);

    } else {

      const updatedEmployees = employees.map((employee) =>
        employee.id === editId
          ? { ...employee, name, email, department }
          : employee
      );

      setEmployees(updatedEmployees);
      setEditId(null);
    }

    setName("");
    setEmail("");
    setDepartment("");

  };


  const handleDeleteEmployee = (id) => {

    setEmployees(
      employees.filter((employee) => employee.id !== id)
    );

  };


  return (
    <div>

      <h1>Employee Management</h1>

      <h2>Enter name</h2>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />


      <h2>Enter E-mail</h2>

      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />


      <h2>Select Department</h2>

      <select
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      >
        <option value="">Select Department</option>
        <option value="IT">IT</option>
        <option value="Finance">Finance</option>
        <option value="HR">HR</option>
      </select>

      <br /><br />


      <button onClick={handleAddEmployee}>
        {editId === null ? "Add Employee" : "Update Employee"}
      </button>


      <br /><br />


      <input
        type="text"
        placeholder="Search employee..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />


      <h2>Employee List</h2>


      <table border="1" cellPadding="10" align="center">

        <thead>

          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Delete</th>
            <th>Edit</th>
          </tr>

        </thead>


        <tbody>

          {employees
            .filter((employee) =>
              employee.name.toLowerCase().includes(search.toLowerCase()) ||
              employee.email.toLowerCase().includes(search.toLowerCase()) ||
              employee.department.toLowerCase().includes(search.toLowerCase())
            )
            .map((employee) => (

              <tr key={employee.id}>

                <td>{employee.id}</td>
                <td>{employee.name}</td>
                <td>{employee.email}</td>
                <td>{employee.department}</td>

                <td>
                  <button onClick={() => handleDeleteEmployee(employee.id)}>
                    Delete
                  </button>
                </td>

                <td>
                  <button onClick={() => {
                    setEditId(employee.id);
                    setName(employee.name);
                    setEmail(employee.email);
                    setDepartment(employee.department);
                  }}>
                    Edit
                  </button>
                </td>

              </tr>

            ))}

        </tbody>

      </table>

    </div>
  );

}

export default App;
