import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Checkbox,
  Tooltip,
  Badge,
  Typography,
  IconButton
} from "@mui/material";
import { useState, useEffect } from "react";

import EmployeeActionMenu from "./EmployeeActionMenu";
import MultiViewModal from "../modals/MultiViewModal";
import NotesModal from "../modals/NotesModal";
import DocumentUploadModal from "../modals/DocumentUploadModal";

import DescriptionIcon from "@mui/icons-material/Description";

import { getDocuments } from "../../api/api";

export default function EmployeeTable({
  data,
  selected,
  setSelected,
  onEdit,
  onReload,
  page,
  limit
}) {
  const [tableData, setTableData] = useState([]);

  const [multiViewOpen, setMultiViewOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [notesEmployee, setNotesEmployee] = useState(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadEmployee, setUploadEmployee] = useState(null);

  /* ================= SELECT LOGIC ================= */
  const allSelected =
    data.length > 0 && selected.length === data.length;

  const someSelected =
    selected.length > 0 && selected.length < data.length;

  const handleSelectAll = (checked) => {
    if (checked) setSelected(data);
    else setSelected([]);
  };

  const toggleSelect = (emp) => {
    setSelected((prev) =>
      prev.find((e) => e.id === emp.id)
        ? prev.filter((e) => e.id !== emp.id)
        : [...prev, emp]
    );
  };

  /* ================= LOAD DOCUMENT COUNTS ================= */
  useEffect(() => {
    async function enrichEmployees() {
      const enriched = await Promise.all(
        data.map(async (emp) => {
          try {
            const docs = await getDocuments(emp.id);

            return {
              ...emp,
              documents: docs,
              document_count: docs.length,
              document_names: docs.map((d) =>
                d.file.split("/").pop()
              )
            };
          } catch {
            return {
              ...emp,
              documents: [],
              document_count: 0,
              document_names: []
            };
          }
        })
      );

      setTableData(enriched);
    }

    enrichEmployees();
  }, [data]);

  /* ================= ACTION HANDLERS ================= */
  const handleNotes = (employee) => {
    setNotesEmployee(employee);
    setNotesOpen(true);
  };

  const handleUpload = (employee) => {
    setUploadEmployee(employee);
    setUploadOpen(true);
  };

  /* ================= TABLE ================= */
  return (
    <>
      <Table size="small">
        <TableHead>
          <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
            <TableCell padding="checkbox" align="center">
              <Checkbox
                checked={allSelected}
                indeterminate={someSelected}
                onChange={(e) =>
                  handleSelectAll(e.target.checked)
                }
              />
            </TableCell>

            <TableCell align="center" sx={{ fontWeight: 600 }}>
              S.No
            </TableCell>

            <TableCell sx={{ fontWeight: 600 }}>
              Employee ID
            </TableCell>
            <TableCell sx={{ fontWeight: 600 }}>
              Name
            </TableCell>
            <TableCell sx={{ fontWeight: 600 }}>
              Contact
            </TableCell>
            <TableCell sx={{ fontWeight: 600 }}>
              Designation
            </TableCell>
            <TableCell sx={{ fontWeight: 600 }}>
              Document Type
            </TableCell>
            <TableCell sx={{ fontWeight: 600 }}>
              Document Name
            </TableCell>
            <TableCell sx={{ fontWeight: 600 }}>
              DOB
            </TableCell>
            <TableCell sx={{ fontWeight: 600 }}>
              Join Date
            </TableCell>
            <TableCell align="center" sx={{ fontWeight: 600 }}>
              Action
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {tableData.map((emp, index) => (
            <TableRow key={emp.id} hover>
              <TableCell padding="checkbox" align="center">
                <Checkbox
                  checked={selected.some(
                    (e) => e.id === emp.id
                  )}
                  onChange={() => toggleSelect(emp)}
                />
              </TableCell>

              <TableCell align="center">
                {(page - 1) * limit + index + 1}
              </TableCell>

              <TableCell>{emp.emp_id}</TableCell>
              <TableCell>{emp.name}</TableCell>
              <TableCell>{emp.contact}</TableCell>
              <TableCell>{emp.designation}</TableCell>
              <TableCell>{emp.document_type}</TableCell>
              

              {/* 📄 DOCUMENT COLUMN */}
              <TableCell>
                <div className="flex items-center gap-2">
                  <Badge
                    badgeContent={emp.document_count}
                    color="primary"
                    invisible={emp.document_count === 0}
                  >
                    <DescriptionIcon
                      color={
                        emp.document_count > 0
                          ? "success"
                          : "disabled"
                      }
                      fontSize="small"
                    />
                  </Badge>

                  {emp.document_count > 0 && (
                    <Tooltip
                      title={emp.document_names.join(", ")}
                      arrow
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          maxWidth: 150,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          cursor: "pointer"
                        }}
                      >
                        {emp.document_names[0]}
                        {emp.document_count > 1 &&
                          ` +${emp.document_count - 1}`}
                      </Typography>
                    </Tooltip>
                  )}
                </div>
              </TableCell>

              <TableCell>{emp.dob}</TableCell>
              <TableCell>{emp.join_date}</TableCell>

              <TableCell align="center">
                <EmployeeActionMenu
                  row={emp}
                  onEdit={onEdit}
                  onNotes={handleNotes}
                  onUpload={handleUpload}
                  onReload={onReload}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* MODALS */}
      <MultiViewModal
        open={multiViewOpen}
        onClose={() => setMultiViewOpen(false)}
        selectedEmployees={selected}
      />

      <NotesModal
        open={notesOpen}
        employee={notesEmployee}
        onClose={() => setNotesOpen(false)}
      />

      <DocumentUploadModal
        open={uploadOpen}
        employee={uploadEmployee}
        onClose={() => setUploadOpen(false)}
        onSuccess={onReload}
      />
    </>
  );
}
