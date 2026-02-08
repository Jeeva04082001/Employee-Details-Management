import {
  IconButton,
  Menu,
  MenuItem
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useState } from "react";
import { deleteEmployee } from "../../api/api";
import DeleteConfirmDialog from "../modals/DeleteConfirmDialog";
import PdfViewerModal from "../modals/PdfViewerModal";
import { getEmployees } from "../../api/api";

export default function EmployeeActionMenu({
  row,
  onEdit,
  onNotes,
  onUpload,
  onReload
}) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [pdfOpen, setPdfOpen] = useState(false);

  const documentUrl = row?.document_url
    ? `http://127.0.0.1:8000${row.document_url}`
    : null;

  console.log(row,'row---');
  console.log(documentUrl,'documentUrl---');
    

  const hasPdf = Boolean(documentUrl);

  const handleViewPdf = () => {
    if (!documentUrl) return;
    setPdfOpen(true);
    setAnchorEl(null);
  };

  const handleDownloadPdf = async () => {
    const res = await fetch(documentUrl);
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = documentUrl.split("/").pop();
    a.click();

    URL.revokeObjectURL(url);
    setAnchorEl(null);
  };

  const handleSingleDelete = async () => {
    try {
      await deleteEmployee(deletingId);
      setConfirmOpen(false);
      onReload(); 
      // window.location.reload(); // later parent refresh-ku change pannalaam
    } catch (err) {
      console.error(err);
    }
  };


  return (
    <>
      {/* ACTION BUTTON */}
      <IconButton size="small" onClick={(e) => setAnchorEl(e.currentTarget)}>
        <MoreVertIcon />
      </IconButton>

      {/* MENU */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
      >
        <MenuItem onClick={() => { onNotes(row); setAnchorEl(null); }}>
          Notes
        </MenuItem>

        <MenuItem  disabled={!row.document_url} onClick={handleViewPdf}>
          View PDF
        </MenuItem>

        <MenuItem disabled={!hasPdf} onClick={handleDownloadPdf}>
          Download PDF
        </MenuItem>

        <MenuItem onClick={() => { onUpload(row); setAnchorEl(null); }}>
          Upload Document
        </MenuItem>

        <MenuItem onClick={() => { onEdit(row); setAnchorEl(null); }}>
          Edit
        </MenuItem>

        <MenuItem
          className="text-red-600"
          onClick={() => { setConfirmOpen(true); setAnchorEl(null); setDeletingId(row.id); }}
        >
          Delete
        </MenuItem>
      </Menu>

      {/* 🔥 IMPORTANT: MODALS OUTSIDE MENU 🔥 */}
      <DeleteConfirmDialog
        open={confirmOpen}
        title="Delete Employee"
        description={`Are you sure you want to delete ${row.name}?`}
        onClose={() => setConfirmOpen(false)}
        // onConfirm={async () => {
        //   await deleteEmployee(row.id);
        //   setConfirmOpen(false);
        //   window.location.reload();
        // }}

        onConfirm={handleSingleDelete}
      />

      <PdfViewerModal
        open={pdfOpen}
        onClose={() => setPdfOpen(false)}
        pdfUrl={documentUrl}
      />
    </>
  );
}
