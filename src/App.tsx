import { useState } from 'react';
import EmployeeTable from './components/EmployeeTable';
import EmployeeSummary from './components/EmployeesSummary';
import './App.css'

function EmployeeList() {

  const [employees,setEmployees] = useState([
    { id: 1, name: "Somchai", department: "IT" },
    { id: 2, name: "Somsri", department: "HR" },
    { id: 3, name: "Anan", department: "Finance" },
  ]);

  const [searchEmp,setSearchEmp] = useState("");
  const [selectDep,setSelectDep] = useState("All");
  const [showForm,setShowForm] = useState(false);
  const [empName,setEmpName] = useState("");
  const [empDpm,setEmpDpm] = useState("")

  const departments = [...new Set(employees.map(emp => emp.department))];
  const filterEmployees = employees.filter((emp) => {
    return emp.name.includes(searchEmp) && (selectDep === "All" || emp.department.includes(selectDep));
  });

function handleAddEmployee() {
  const newEmployee = {
    id: 4,
    name: empName,
    department: empDpm
  };
  setEmployees([...employees,newEmployee]);
  setShowForm(false);
}

  return (
    <>
      <div className='flex items-center justify-between pr-3'>
        <div>
          <h3 className='text-2xl font-bold text-blue-700 '>Employee Management</h3>
        <p>Manage your employee</p>
        </div>
        <div>
          <button className='bg-blue-500 rounded-lg px-4 py-2 font-medium text-white hover:bg-blue-700' onClick={()=>setShowForm(true)}>+ Add Employee</button>
          </div>
        </div>
        <div>
            <EmployeeSummary employees={employees} />

          <h3>Employee List</h3>
          <div className='my-4'>
          <input type="text" placeholder='ค้นหาพนักงาน' value={searchEmp} onChange={(e) => setSearchEmp(e.target.value)} className="w-150 rounded-lg border border-gray-300 px-4 py-2 mx-2"/>
          <select value={selectDep} onChange={(e) => setSelectDep(e.target.value)}   className="department-select rounded-lg border border-gray-300 bg-white px-4 py-2"
>
              <option value="All">ทุกแผนก</option>
              <option value="IT">IT</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
            </select>

            <EmployeeTable employees={filterEmployees} />
          </div>
        </div>

        {showForm && (
          <div>
            <div>
          <p>ชื่อ</p>
          <input className='border rounded border-gray-200' type="text" placeholder='ชื่อพนักงาน' value={empName} onChange={(e)=>setEmpName(e.target.value)}/>

          <p>แผนก</p>
          <select value={empDpm} onChange={(e)=> setEmpDpm(e.target.value)}>
            <option value="">เลือกแผนก</option>
            {departments.map((department) => {
              return (
                <option key={department} value={department}>
                  {department}
                </option>
              )
            })}
          </select>

          <button className='rounded-lg bg-gray-200 px-4 py-2 text-gray-700 hover:bg-gray-300' onClick={()=>setShowForm(false)}>Cancel</button>
          <button className='rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700' onClick={handleAddEmployee}>Save</button>
            </div>
          </div>
        )}
    </>
  )
}

export default EmployeeList
