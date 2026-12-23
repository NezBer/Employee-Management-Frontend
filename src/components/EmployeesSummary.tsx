type Employee = {
  id: number;
  name: string;
  department: string;
};

type EmployeeSummaryProp = {
    employees: Employee[];
}

function EmployeeSummary({employees}: EmployeeSummaryProp) {
    const departments = [...new Set(employees.map(emp => emp.department))];

    return (
     <div>
        <div className='my-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {departments.map(department => {
            const count = employees.filter(emp => emp.department === department).length;

            return (
              <div key={department} className='rounded-lg border border-gray-200 bg-white p-3 shadow-sm '>
                <h3 className="text-lg font-semibold">{department}</h3>
                <p className="mt-2 text-3xl font-bold text-blue-600">
          {count}
          <span className="ml-2 text-sm font-normal text-gray-500">
            คน
          </span>
        </p>

              </div>
            );
          })}
         </div>
     </div>   
    )
         }

export default EmployeeSummary;