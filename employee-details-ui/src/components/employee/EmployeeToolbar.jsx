import {
  IconButton,
  Select,
  MenuItem,
  Tooltip
} from "@mui/material";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import RefreshIcon from "@mui/icons-material/Refresh";
import DeleteIcon from "@mui/icons-material/Delete";
import DownloadIcon from "@mui/icons-material/Download";
import ViewModuleIcon from "@mui/icons-material/ViewModule";
import { exportToCsv } from "../../utils/exportCsv";
import UploadFileIcon from "@mui/icons-material/UploadFile";



export default function EmployeeToolbar({
  onFilterClick,
  limit,
  onLimitChange,
  selectedCount,
  onMultiView,
  onAdd,
  onRefresh,
  exportData,
  onDeleteSelected,
  onExcelUpload           
}) {
  return (
    <div className="flex justify-between items-center mb-3">
      {/* LEFT: FILTER BUTTON */}
      <button
        onClick={onFilterClick}
        className="
          flex items-center gap-1
          px-3 py-1.5
          text-sm font-medium
          text-gray-700
          bg-white
          border border-gray-300
          rounded-md
          hover:bg-gray-50
        "
      >
        <FilterAltIcon fontSize="small" />
        Add Filter
      </button>

      {/* RIGHT ACTIONS */}
      <div className="flex items-center gap-2">
        {/* ADD EMPLOYEE */}
        <button
          onClick={onAdd}
          className="
            px-3 py-1.5
            text-sm font-medium
            text-gray-700
            bg-white
            border border-gray-300
            rounded-md
            hover:bg-gray-50
          "
        >
          + Add Employee
        </button>

        {/* MULTI VIEW */}
        {selectedCount > 0 && (
          <Tooltip title="Multi View">
            <IconButton size="small" onClick={onMultiView}>
              <ViewModuleIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        )}

        {/* EXPORT */}
        <Tooltip title="Export CSV">
          <IconButton
            size="small"
            onClick={() => exportToCsv(exportData, "employees.csv")}
            disabled={!exportData?.length}
          >
            <DownloadIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        {/* EXCEL UPLOAD */}
        <Tooltip title="Upload Excel">
          <IconButton size="small" onClick={onExcelUpload}>
            <UploadFileIcon fontSize="small" />
          </IconButton>
        </Tooltip>



        {/* REFRESH */}
        <Tooltip title="Refresh">
          <IconButton size="small" onClick={onRefresh}>
            <RefreshIcon fontSize="small" />
          </IconButton>
        </Tooltip>


       
        {/* DELETE (Bulk Delete) */}
        <Tooltip
          title={
            selectedCount > 0
              ? `Delete ${selectedCount} selected`
              : "Select rows to delete"
          }
        >
          <span>
            <IconButton
              size="small"
              disabled={selectedCount === 0}
              onClick={onDeleteSelected}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>


        {/* LIMIT */}
        <Select
          size="small"
          value={limit}
          onChange={(e) => onLimitChange(e.target.value)}
          sx={{
            height: 32,
            fontSize: "0.875rem"
          }}
        >
          <MenuItem value={5}>5</MenuItem>
          <MenuItem value={10}>10</MenuItem>
        </Select>
      </div>
    </div>
  );
}
