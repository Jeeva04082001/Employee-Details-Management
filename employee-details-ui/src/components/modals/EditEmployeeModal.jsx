import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem
} from "@mui/material";
import { useState, useEffect } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Loader from "../common/Loader";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";


const documentTypes = [
  "JOINING",
  "PAN",
  "AADHAAR",
  "OTHER"
];

export default function EditEmployeeModal({open,onClose,employee,onSave,}) {
  
  const [loading, setLoading] = useState(false);

  const isAgeValid = (dob) => {
      return dayjs().diff(dayjs(dob), "year") >= 18;
    };
  
    const isValidPhone = (phone) => {
    return /^[0-9]{10}$/.test(phone);
  };
  


  const [form, setForm] = useState({
    id: null,  
    emp_id: "",
    name: "",
    contact: "",
    designation: "",
    document_type: "",
    dob: "",
    join_date: ""
  });

  // console.log(loading,'loading');
  

  useEffect(() => {
    if (employee) {
      setForm({
        id: employee.id,
        emp_id: employee.emp_id,
        name: employee.name,
        contact: employee.contact,
        designation: employee.designation,
        document_type: employee.document_type,
        dob: employee.dob,
        join_date: employee.join_date
      });
    }
  }, [employee]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // const handleSave = () => {
  //   console.log(form,'form---');
    
  //   onSave(employee.id,form);
  //   onClose();
  // };

  const handleSave = async () => {
    setLoading(true);
    try {
      if (!isAgeValid(form.dob)) {
        toast.error("Employee must be at least 18 years old");
        return;
      }
    
      if (!isValidPhone(form.contact)) {
        toast.error("Contact number must be exactly 10 digits");
        return;
      }

      await onSave(employee.id, form);
    } finally {
      setLoading(false);
    }
  };


  if (!employee) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Edit Employee</DialogTitle>

      <DialogContent className="relative grid grid-cols-2 gap-4 mt-2" sx={{pt: 3, overflow: "visible"}}>
        {loading && <Loader />}
        <TextField
          label="Employee ID"
          name="emp_id"              
          value={form.emp_id}
          onChange={handleChange}
          required
        />

        <TextField
          label="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <TextField
          label="Contact Number"
          name="contact"
          value={form.contact}
          onChange={handleChange}
          required
        />

        <TextField
          label="Designation"
          name="designation"
          value={form.designation}
          onChange={handleChange}
          required
        />

        <TextField
          select
          label="Document Type"
          name="document_type"        // ✅ FIXED
          value={form.document_type}
          onChange={handleChange}
          required
        >
          {documentTypes.map((doc) => (
            <MenuItem key={doc} value={doc}>
              {doc}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          label="DOB"
          name="dob"
          type="date"
          value={form.dob}
          onChange={handleChange}
          InputLabelProps={{ shrink: true }}
          required
        />

        <TextField
          label="Join Date"
          name="join_date"            // ✅ FIXED
          type="date"
          value={form.join_date}
          onChange={handleChange}
          InputLabelProps={{ shrink: true }}
          required
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="contained"
          onClick={handleSave}
          disabled={loading}
        >
          {loading ? (
            <CircularProgress size={20} color="inherit" />
          ) : (
            "Save Changes"
          )}
        </Button>

      </DialogActions>
    </Dialog>
  );
}
