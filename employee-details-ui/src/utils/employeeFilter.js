export function filterEmployees(data, filters, mode) {
  return data.filter((emp) => {
    // helper function
    const matchText = (fieldValue, filterValue) => {
      if (!filterValue) return true;

      const empVal = String(fieldValue ?? "").toLowerCase();
      const filterVal = filterValue.toLowerCase();

      if (mode === "starts") {
        return empVal.startsWith(filterVal);
      }

      // anywhere
      return empVal.includes(filterVal);
    };

    // TEXT FIELDS
    if (!matchText(emp.emp_id, filters.empId)) return false;
    if (!matchText(emp.name, filters.name)) return false;
    if (!matchText(emp.contact, filters.contact)) return false;
    if (!matchText(emp.designation, filters.designation)) return false;

    // DOCUMENT TYPE (exact match)
    if (
      filters.documentType &&
      emp.document_type !== filters.documentType
    ) {
      return false;
    }

    // JOIN DATE 
    if (filters.joinMode === "between") {
      const date = new Date(emp.join_date);
      return (
        date >= new Date(filters.joinFrom) &&
        date <= new Date(filters.joinTo)
      );
    }

    if (filters.joinMode === "before") {
      return new Date(emp.join_date) < new Date(filters.joinDate);
    }

    if (filters.joinMode === "after") {
      return new Date(emp.join_date) > new Date(filters.joinDate);
    }

    if (filters.joinMode === "on") {
      return emp.join_date === filters.joinDate;
    }


    return true;
  });
}
