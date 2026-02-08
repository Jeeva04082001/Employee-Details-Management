import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box
} from "@mui/material";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

export default function DeleteConfirmDialog({
  open,
  title = "Delete Employees",
  count = 1,
  onClose,
  onConfirm
}) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          p: 1
        }
      }}
    >
      {/* HEADER */}
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <WarningAmberIcon color="error" />
          <Typography variant="h6" fontWeight={600}>
            {title}
          </Typography>
        </Box>
      </DialogTitle>

      {/* CONTENT */}
      <DialogContent>
        <Typography variant="body2" color="text.secondary">
          Are you sure you want to delete{" "}
          <Typography
            component="span"
            fontWeight={600}
            color="text.primary"
          >
            {count}
          </Typography>{" "}
          employee{count > 1 ? "s" : ""}?
        </Typography>

        <Typography
          variant="body2"
          sx={{ mt: 1 }}
          color="error.main"
        >
          This action cannot be undone.
        </Typography>
      </DialogContent>

      {/* ACTIONS */}
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button
          onClick={onClose}
          variant="text"
          sx={{ color: "text.secondary" }}
        >
          Cancel
        </Button>

        <Button
          onClick={onConfirm}
          variant="contained"
          color="error"
          sx={{
            px: 3,
            borderRadius: 2,
            textTransform: "none"
          }}
        >
          Yes, Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
}
