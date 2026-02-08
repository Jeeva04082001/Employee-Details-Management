import {
  Dialog,
  DialogContent,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  RadioGroup,
  Radio,
  MenuItem
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ReplayIcon from "@mui/icons-material/Replay";
import { useState } from "react";

import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

const documentTypes = [
  { label: "Select Document Type", value: "" },
  { label: "Joining Form", value: "JOINING" },
  { label: "PAN Card", value: "PAN" },
  { label: "Aadhaar Card", value: "AADHAAR" }
];

export default function FilterEmployeeModal({ open, onClose, onApply }) {
  const [mode, setMode] = useState("anywhere"); // anywhere | starts
  const [joinMode, setJoinMode] = useState("on"); // before | after | on | between

  const [filters, setFilters] = useState({
    empId: "",
    name: "",
    contact: "",
    designation: "",
    documentType: "",
    joinDate: "",
    joinFrom: "",
    joinTo: ""
  });

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleClear = () => {
    setFilters({
      empId: "",
      name: "",
      contact: "",
      designation: "",
      documentType: "",
      joinDate: "",
      joinFrom: "",
      joinTo: ""
    });
    setMode("anywhere");
    setJoinMode("on");
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 3, p: 2 }
      }}
    >
      <DialogContent>
        {/* HEADER */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-lg font-semibold">Filter Hr Files</h2>

          <FormControlLabel
            control={
              <Checkbox
                checked={mode === "anywhere"}
                onChange={(e) =>
                  setMode(e.target.checked ? "anywhere" : "starts")
                }
              />
            }
            label="Anywhere"
          />
        </div>

        {/* INPUT GRID */}
        <div className="grid grid-cols-2 gap-4">
          <TextField
            label="Employee ID"
            placeholder={mode === "anywhere" ? "Anywhere" : "Starts With"}
            size="small"
            name="empId"
            value={filters.empId}
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Name"
            placeholder={mode === "anywhere" ? "Anywhere" : "Starts With"}
            size="small"
            name="name"
            value={filters.name}
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Contact Number"
            placeholder={mode === "anywhere" ? "Anywhere" : "Starts With"}
            size="small"
            name="contact"
            value={filters.contact}
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Designation"
            placeholder={mode === "anywhere" ? "Anywhere" : "Starts With"}
            size="small"
            name="designation"
            value={filters.designation}
            onChange={handleChange}
            fullWidth
          />

          <TextField
            select
            label="Document Type"
            size="small"
            name="documentType"
            value={filters.documentType}
            onChange={handleChange}
            fullWidth
          >
            {documentTypes.map((doc) => (
              <MenuItem key={doc.value} value={doc.value}>
                {doc.label}
              </MenuItem>
            ))}
          </TextField>
        </div>

        {/* JOIN DATE */}
        <div className="mt-5">
          <p className="text-sm font-medium mb-2">Join Date</p>

          <RadioGroup
            row
            value={joinMode}
            onChange={(e) => setJoinMode(e.target.value)}
          >
            <FormControlLabel value="before" control={<Radio size="small" />} label="Before" />
            <FormControlLabel value="after" control={<Radio size="small" />} label="After" />
            <FormControlLabel value="on" control={<Radio size="small" />} label="On" />
            <FormControlLabel value="between" control={<Radio size="small" />} label="Between" />
          </RadioGroup>

          <LocalizationProvider dateAdapter={AdapterDayjs}>
            {/* SINGLE DATE */}
            {joinMode !== "between" && (
              <DatePicker
                label="Join Date"
                disableFuture
                value={filters.joinDate ? dayjs(filters.joinDate) : null}
                onChange={(newValue) =>
                  setFilters({
                    ...filters,
                    joinDate: newValue ? newValue.format("YYYY-MM-DD") : ""
                  })
                }
                slotProps={{
                  textField: {
                    size: "small",
                    fullWidth: true
                  }
                }}
              />
            )}

            {/* BETWEEN DATE */}
            {joinMode === "between" && (
              <div className="grid grid-cols-2 gap-3">
                <DatePicker
                  label="From"
                  disableFuture
                  value={filters.joinFrom ? dayjs(filters.joinFrom) : null}
                  onChange={(newValue) =>
                    setFilters({
                      ...filters,
                      joinFrom: newValue ? newValue.format("YYYY-MM-DD") : ""
                    })
                  }
                  slotProps={{
                    textField: {
                      size: "small",
                      fullWidth: true
                    }
                  }}
                />

                <DatePicker
                  label="To"
                  disableFuture
                  value={filters.joinTo ? dayjs(filters.joinTo) : null}
                  onChange={(newValue) =>
                    setFilters({
                      ...filters,
                      joinTo: newValue ? newValue.format("YYYY-MM-DD") : ""
                    })
                  }
                  slotProps={{
                    textField: {
                      size: "small",
                      fullWidth: true
                    }
                  }}
                />
              </div>
            )}
          </LocalizationProvider>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex justify-between items-center mt-6">
          <Button
            variant="contained"
            startIcon={<SearchIcon />}
            onClick={() =>
              onApply(
                {
                  ...filters,
                  joinMode
                },
                mode
              )
            }
          >
            Search
          </Button>

          <Button
            variant="outlined"
            startIcon={<ReplayIcon />}
            onClick={handleClear}
          >
            Clear
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
