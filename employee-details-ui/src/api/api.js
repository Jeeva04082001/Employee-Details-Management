const BASE_URL = "http://127.0.0.1:8009/api";

// const BASE_URL = "http://localhost:8009/api";

export async function getEmployees() {
  const res = await fetch(`${BASE_URL}/employees/`);
  return res.json();
}

export async function createEmployee(data) {
  const res = await fetch(`${BASE_URL}/employees/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateEmployee(id, data) {
  const res = await fetch(`${BASE_URL}/employees/${id}/`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteEmployee(id) {
  const res = await fetch(`${BASE_URL}/employees/${id}/`, {
    method: "DELETE",
  });
  return res.json();
}


export async function getNotes(employeeId) {
  const res = await fetch(`${BASE_URL}/notes/?employee=${employeeId}`);
  return res.json();
}

export async function addNote(data) {
  const res = await fetch(`${BASE_URL}/notes/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteNote(id) {
  const res = await fetch(`${BASE_URL}/notes/${id}/`, {
    method: "DELETE",
  });
  return res.json();
}

export async function uploadDocument(formData) {
  const res = await fetch(`${BASE_URL}/documents/`, {
    method: "POST",
    body: formData,
  });
  return res.json();
}

export async function getDocuments(employeeId) {
  const res = await fetch(`${BASE_URL}/documents/?employee=${employeeId}`);
  return res.json();
}


export const uploadEmployeesExcel = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${BASE_URL}/employees/upload-excel/`,{
    method: "POST",
    body: formData
  });

  // const res = await fetch("http://127.0.0.1:8000/employees/upload-excel/", {
  //   method: "POST",
  //   body: formData
  // });

  if (!res.ok) {
    throw new Error("Excel upload failed");
  }

  return res.json();
};


export async function deleteDocument(documentId) {
  const res = await fetch(
    `${BASE_URL}/documents/${documentId}/`,
    { method: "DELETE" }
  );

  if (!res.ok) {
    throw new Error("Failed to delete document");
  }

  return res.json();
}






