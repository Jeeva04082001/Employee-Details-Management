import { useState ,useEffect} from "react";
import EmployeeToolbar from "../components/employee/EmployeeToolbar";
import EmployeeTable from "../components/employee/EmployeeTable";
import EmployeePagination from "../components/employee/EmployeePagination";
import FilterEmployeeModal from "../components/modals/FilterEmployeeModal";
import MultiViewModal from "../components/modals/MultiViewModal";

import employeeData from "../data/employeeData";
import { filterEmployees } from "../utils/employeeFilter";
// import { fetchEmployees } from "../api/employeeApi";
import { getEmployees, createEmployee, updateEmployee } from "../api/api";
// import AddEmployeeModal from "../components/modals/AddEmployeeModal";
import EmployeeFormModal from "../components/modals/EmployeeFormModal";
// import { createEmployee,updateEmployee } from "../../api/api";
import { deleteEmployee } from "../api/api";
import DeleteConfirmDialog from "../components/modals/DeleteConfirmDialog";
import ExcelUploadModal from "../components/modals/ExcelUploadModal";
import { uploadEmployeesExcel } from "../api/api";


export default function EmployeeDetails() {
  const [filterOpen, setFilterOpen] = useState(false);
  const [multiViewOpen, setMultiViewOpen] = useState(false);
  const [employees, setEmployees] = useState([]); 
  const [selected, setSelected] = useState([]); 
  const [limit, setLimit] = useState(5);
  const [page, setPage] = useState(1);
  const [filteredData, setFilteredData] = useState(employeeData);
  const [formOpen, setFormOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [excelOpen, setExcelOpen] = useState(false);

  const totalPages = Math.ceil(filteredData.length / limit);
  const start = (page - 1) * limit;
  const pagedData = filteredData.slice(start, start + limit);

  // const handleApplyFilter = (filters, mode) => {
  //   setFilteredData(filterEmployees(employeeData, filters, mode));
  //   setPage(1);
  //   setFilterOpen(false);
  // };

  console.log(selected,'selecteddddddddddd-----------');
  
  const handleApplyFilter = (filters, mode) => {
    const result = filterEmployees(employees, filters, mode);
    setFilteredData(result);
    setPage(1);
    setFilterOpen(false);
  };



  const loadEmployees = () => {
  getEmployees().then((data) => {
    setEmployees(data);
    setFilteredData(data);
  });
};

useEffect(() => {
  loadEmployees();
}, []);


  const handleRefresh = () => {
    setSelected([]);        // optional
    setPage(1);             // optional
    loadEmployees();        // 🔥 main refresh
  };


  const handleBulkDelete = () => {
    if (selected.length === 0) return;
    setDeleteConfirmOpen(true);
  };


  useEffect(() => {
    console.log("FORM OPEN:", formOpen);
    console.log("EDITING:", editingEmployee);
  }, [formOpen, editingEmployee]);

  const confirmBulkDelete = async () => {
    try {
      await Promise.all(
        selected.map((emp) => deleteEmployee(emp.id))
      );

      setSelected([]);
      setDeleteConfirmOpen(false);
      loadEmployees(); // 🔥 refresh table
    } catch (err) {
      console.error(err);
    }
  };




  return (
    <>
      <EmployeeToolbar
        onFilterClick={() => setFilterOpen(true)}
        
        onAdd={() => {
          setEditingEmployee(null);
          setFormOpen(true)}
        }
        onRefresh={handleRefresh} 
        limit={limit}
        onLimitChange={(v) => {
          setLimit(v);
          setPage(1);
        }}
        selectedCount={selected.length}
        onDeleteSelected={handleBulkDelete}
        onMultiView={() => setMultiViewOpen(true)}
        exportData={filteredData}
        onExcelUpload={() => setExcelOpen(true)}
      />

      <EmployeeTable
        data={pagedData}
        selected={selected}
        setSelected={setSelected}
        onEdit={(emp) => {
          setEditingEmployee(emp); // EDIT MODE
          setFormOpen(true);
        }}
        page={page}       
        limit={limit}
        onReload={loadEmployees}
      />

      <EmployeePagination
        page={page}
        totalPages={totalPages}
        onChange={setPage}
      />

      <FilterEmployeeModal
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        onApply={handleApplyFilter}
      />

      <MultiViewModal
        open={multiViewOpen}
        onClose={() => setMultiViewOpen(false)}
        selectedEmployees={selected}
      />

      {/* <AddEmployeeModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onSuccess={loadEmployees}
      /> */}

      <EmployeeFormModal
        open={formOpen}
        employee={editingEmployee}
        onClose={() => setFormOpen(false)}
        onSave={async (data) => {
          if (editingEmployee) {
            await updateEmployee(editingEmployee.id, data);
          } else {
            await createEmployee(data);
          }
          loadEmployees();
        }}
      />

      <DeleteConfirmDialog
        open={deleteConfirmOpen}
        count={selected.length}
        title="Delete Employees"
        description={`Are you sure you want to delete ${selected.length} employee(s)?`}
        onClose={() => setDeleteConfirmOpen(false)}
        onConfirm={confirmBulkDelete}
      />

      {/* <ExcelUploadModal
        open={excelOpen}
        onClose={() => setExcelOpen(false)}
        onUpload={async (file) => {
          try {
            await uploadEmployeesExcel(file);
            setExcelOpen(false);
            loadEmployees(); // 🔥 refresh table
          } catch (err) {
            console.error(err);
            alert("Excel upload failed");
          }
        }}
      /> */}

      <ExcelUploadModal
        open={excelOpen}
        onClose={() => setExcelOpen(false)}
        onSuccess={loadEmployees}
      />





    </>
  );
}
