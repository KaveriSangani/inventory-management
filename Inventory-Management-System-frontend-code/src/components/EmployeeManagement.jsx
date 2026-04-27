import { useState, useEffect } from 'react';
import EmployeeForm from './EmployeeForm';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrash } from '@fortawesome/free-solid-svg-icons'; // Import icons
import "./EmployeeManagement.css"

const EmployeeManagement = () => {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch employees from API
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:8092/api/employees', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
    
        if (!response.ok) {
          throw new Error(`Failed to fetch employees: ${response.statusText}`);
        }
    
        // Handle empty response
        const text = await response.text();
        const data = text ? JSON.parse(text) : [];
        
        setEmployees(data);
        setFilteredEmployees(data);
      } catch (err) {
        console.error("Error fetching employees:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  useEffect(() => {
    const results = employees.filter(employee => {
      // Safe access with optional chaining and default values
      const name = employee.name?.toLowerCase() || '';
      const role = employee.role?.toLowerCase() || '';
      const gender = employee.gender?.toLowerCase() || '';
      const searchText = searchTerm.toLowerCase();
  
      return (
        name.includes(searchText) ||
        employee.id.toString().includes(searchTerm) ||
        role.includes(searchText) ||
        gender.includes(searchText)
      );
    });
    setFilteredEmployees(results);
  }, [searchTerm, employees]);

  const handleAddEmployee = async (newEmployee) => {
    const completeEmployee = {
      ...newEmployee,
      email: newEmployee.email || `${newEmployee.username}@company.com`, // Fallback email
      contact: newEmployee.contact || "0000000000", // Temporary fallback
      address: newEmployee.address || "Not specified"
    };
    try {
      const token = localStorage.getItem('token');
      
      // Check if token exists
      if (!token) {
        throw new Error('No authentication token found. Please log in.');
      }
  
      // Add validation for required fields
      if (!newEmployee.name || !newEmployee.role) {
        throw new Error('Required fields are missing');
      }
  
      const response = await fetch('http://localhost:8092/api/employees', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(completeEmployee),
      });
  
      // Handle HTTP errors
      if (!response.ok) {
        const errorText = await response.text();
        let errorMessage = `Request failed: ${response.status} ${response.statusText}`;
        
        try {
          const errorData = JSON.parse(errorText);
          errorMessage = errorData.message || errorData.error || errorMessage;
        } catch {
          setError(err.message);
          errorMessage = errorText || errorMessage;
        }
        
        throw new Error(errorMessage);
      }
     
      const createdEmployee = await response.json();
      setEmployees([...employees, createdEmployee]);
      setFilteredEmployees([...filteredEmployees, createdEmployee]);
      setShowAddModal(false);
    } catch (err) {
      console.error('Add Employee Error:', err);
      setError(err.message);
      // Consider redirecting to login if token is invalid
      if (err.message.includes('authentication')) {
        window.location = '/login';
      }
    }
  };
  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem('token'); // Get the token from local storage
      const response = await fetch(`http://localhost:8092/api/employees/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}` // Include the token in the header
        }
      });

      if (!response.ok) {
        const errorMessage = await response.text();
        throw new Error(`Failed to delete employee: ${errorMessage}`);
      }

      setEmployees(employees.filter(emp => emp.id !== id));
      setFilteredEmployees(filteredEmployees.filter(emp => emp.id !== id)); // Update filtered employees
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUpdateEmployee = async (updatedEmployee) => {
    try {
      const token = localStorage.getItem('token'); // Get the token from local storage
      const response = await fetch(`http://localhost:8092/api/employees/${updatedEmployee.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` // Include the token in the header
        },
        body: JSON.stringify(updatedEmployee),
      });

      if (!response.ok) {
        const errorMessage = await response.text();
        throw new Error(`Failed to update employee: ${errorMessage}`);
      }

      const updatedEmployeeFromServer = await response.json();
      setEmployees(employees.map(emp => 
        emp.id === updatedEmployeeFromServer.id ? updatedEmployeeFromServer : emp
      ));
      setFilteredEmployees(filteredEmployees.map(emp => 
        emp.id === updatedEmployeeFromServer.id ? updatedEmployeeFromServer : emp
      )); // Update filtered employees
      setSelectedEmployee(null);
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return <div className="loading">Loading employees...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="employee-management">
      <div className="header">
        <input
          type="text"
          placeholder="Search by ID, Name, Role, or Gender"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input2"
        />
        <button className="new-emp" onClick={() => setShowAddModal(true)}>New Employee</button>
      </div>

      {filteredEmployees.length === 0 ? (
        <div className="no-data">No employees found. Click "Add Employee" to create new entries.</div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Contact</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map(employee => (
              <tr key={employee.id}>
                <td>{employee.id}</td>
                <td>{employee.name}</td>
                <td>{employee.email}</td>
                <td>{employee.contact}</td>
                <td>{employee.role}</td>
                <td>
                <button className="edit-button2" onClick={() => setSelectedEmployee(employee)}>
                    <FontAwesomeIcon icon={faEdit} /> {/* Edit icon */}
                  </button>
                  <button className="delete-button2" onClick={() => handleDelete(employee.id)}>
                    <FontAwesomeIcon icon={faTrash} /> {/* Delete icon */}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Modals */}
      {showAddModal && (
        <EmployeeForm
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAddEmployee}
        />
      )}

      {selectedEmployee && (
        <EmployeeForm
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
          onSubmit={handleUpdateEmployee}
        />
      )}
    </div>
  );
};

export default EmployeeManagement;