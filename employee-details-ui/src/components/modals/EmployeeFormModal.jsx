import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem
} from "@mui/material";
import { useState,useEffect } from "react";
import { toast } from "react-toastify";
import { createEmployee } from "../../api/api";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import CircularProgress from "@mui/material/CircularProgress";


export default function EmployeeFormModal({ open, onClose,employee,onSave }) {
  const [form, setForm] = useState({
    emp_id: "",
    name: "",
    contact: "",
    designation: "",
    document_type: "",
    dob: "",
    join_date: ""
  });
  const isEdit = Boolean(employee);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (employee) {
      setForm({
        emp_id: employee.emp_id,
        name: employee.name,
        contact: employee.contact,
        designation: employee.designation,
        document_type: employee.document_type,
        dob: employee.dob,
        join_date: employee.join_date
      });
    } else {
      setForm({
        emp_id: "",
        name: "",
        contact: "",
        designation: "",
        document_type: "",
        dob: "",
        join_date: ""
      });
    }
  }, [employee, open]);


  const isAgeValid = (dob) => {
    return dayjs().diff(dayjs(dob), "year") >= 18;
  };

  const isValidPhone = (phone) => {
  return /^[0-9]{10}$/.test(phone);
};



  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

//   const handleSubmit = async () => {
//     // basic validation
//     for (let key in form) {
//       if (!form[key]) {
//         toast.error("All fields are required");
//         return;
//       }
//     }

//     if (!isAgeValid(form.dob)) {
//         toast.error("Employee must be at least 18 years old");
//         return;
//     }

//     if (!isValidPhone(form.contact)) {
//         toast.error("Contact number must be exactly 10 digits");
//         return;
//     }

//     await createEmployee(form);
//     toast.success("Employee added");

//     onSuccess(); // reload table
//     onClose();
//   };

  const handleSave = async () => {
    for (let key in form) {
      if (!form[key]) {
        toast.error("All fields are required");
        return;
      }
    }

    if (!isValidPhone(form.contact)) {
      toast.error("Contact number must be 10 digits");
      return;
    }

    if (!isAgeValid(form.dob)) {
      toast.error("Employee must be at least 18 years old");
      return;
    }

    setLoading(true);
    try {
      await onSave(form);
      onClose();
    } finally {
      setLoading(false);
    }
  };


  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        {isEdit ? "Edit Employee" : "Add Employee"}
      </DialogTitle>

      <DialogContent className="grid grid-cols-2 gap-4" sx={{pt: 3, overflow: "visible"}}>
        <TextField
          label="Employee ID"
          name="emp_id"
          value={form.emp_id}
          onChange={handleChange}
        />

        <TextField
          label="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
        />

        <TextField
          label="Contact"
          name="contact"
          value={form.contact}
          onChange={handleChange}
          inputProps={{
            maxLength: 10,
            inputMode: "numeric",
            pattern: "[0-9]*"
        }}
        />

        <TextField
          label="Designation"
          name="designation"
          value={form.designation}
          onChange={handleChange}
        />

        <TextField
          select
          label="Document Type"
          name="document_type"
          value={form.document_type}
          onChange={handleChange}
        >
          <MenuItem value="PAN">PAN Card</MenuItem>
          <MenuItem value="AADHAAR">Aadhaar Card</MenuItem>
          <MenuItem value="JOINING">Joining Form</MenuItem>
          <MenuItem value="OTHER">Other</MenuItem>
        </TextField>

        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
                label="DOB"
                disableFuture
                value={form.dob ? dayjs(form.dob) : null}
                onChange={(newValue) =>
                setForm({
                    ...form,
                    dob: newValue ? newValue.format("YYYY-MM-DD") : ""
                })
                }
                slotProps={{
                textField: {
                    fullWidth: true,
                    InputLabelProps: { shrink: true }
                }
                }}
            />

            <DatePicker
                label="Join Date"
                disableFuture
                value={form.join_date ? dayjs(form.join_date) : null}
                onChange={(newValue) =>
                setForm({
                    ...form,
                    join_date: newValue ? newValue.format("YYYY-MM-DD") : ""
                })
                }
                slotProps={{
                textField: {
                    fullWidth: true,
                    InputLabelProps: { shrink: true }
                }
                }}
            />
        </LocalizationProvider>


      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="contained"
          onClick={handleSave}
          disabled={loading}
        >
          {loading ? <CircularProgress size={20} /> : "Save"}
        </Button>

      </DialogActions>
    </Dialog>
  );
}
