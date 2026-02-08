import employeeData from "../data/employeeData";

export function fetchEmployees() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(employeeData), 500);
  });
}

export function updateEmployee(updated) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(updated), 300);
  });
}
