import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography
} from "@mui/material";
import { useState } from "react";
import { uploadEmployeesExcel } from "../../api/api";
import { toast } from "react-toastify";

export default function ExcelUploadModal({
  open,
  onClose,
  onSuccess
}) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      toast.error("Please select an Excel file");
      return;
    }

    setLoading(true);

    // 🔥🔥🔥 YOUR CODE GOES HERE 🔥🔥🔥
    try {
      const res = await uploadEmployeesExcel(file);

      toast.success(
        `Uploaded: ${res.created}, Skipped: ${res.skipped}`
      );

      if (res.skipped > 0) {
        toast.warn(
          `Duplicate Emp IDs: ${res.skipped_emp_ids.join(", ")}`
        );
      }

      onSuccess();   // 👉 loadEmployees()
      onClose();
    } catch (err) {
      toast.error("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Upload Employees (Excel)</DialogTitle>

      <DialogContent>
        <Typography variant="body2" sx={{ mb: 2 }}>
          Upload an Excel file (.xlsx) with employee details.
        </Typography>

        <input
          type="file"
          accept=".xlsx,.xls"
          onChange={(e) => setFile(e.target.files[0])}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="contained"
          onClick={handleUpload}
          disabled={loading}
        >
          {loading ? "Uploading..." : "Upload"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
