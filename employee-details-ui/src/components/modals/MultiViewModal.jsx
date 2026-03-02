import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  CircularProgress,
  Box,
  Divider
} from "@mui/material";
import PrintIcon from "@mui/icons-material/Print";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import ZoomOutIcon from "@mui/icons-material/ZoomOut";
import CloseIcon from "@mui/icons-material/Close";
import { useEffect, useState } from "react";


const BASE_URL = "http://127.0.0.1:8009/api";

export default function MultiViewModal({
  open,
  onClose,
  selectedEmployees
}) {
  const [zoom, setZoom] = useState(100);
  const [blobUrls, setBlobUrls] = useState({});
  const [loading, setLoading] = useState({});

  // Load PDFs as blob (X-Frame safe)
  useEffect(() => {
    if (!open) return;

    selectedEmployees.slice(0, 2).forEach((emp) => {
      if (!emp.document_url) return;

      setLoading((l) => ({ ...l, [emp.id]: true }));

      fetch(`${BASE_URL}${emp.document_url}`)
        .then((res) => res.blob())
        .then((blob) => {
          const url = URL.createObjectURL(blob);
          setBlobUrls((prev) => ({
            ...prev,
            [emp.id]: url
          }));
          setLoading((l) => ({ ...l, [emp.id]: false }));
        })
        .catch(() =>
          setLoading((l) => ({ ...l, [emp.id]: false }))
        );
    });

    return () => {
      Object.values(blobUrls).forEach((url) =>
        URL.revokeObjectURL(url)
      );
    };
  }, [open, selectedEmployees]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xl"
      fullWidth
      PaperProps={{
        sx: {
          height: "90vh"
        }
      }}
    >
      {/* HEADER */}
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 2
        }}
      >
        <strong>Multi View</strong>

        <Box sx={{ display: "flex", gap: 1 }}>
          <IconButton onClick={() => window.print()}>
            <PrintIcon />
          </IconButton>

          <IconButton onClick={() => setZoom((z) => Math.min(200, z + 10))}>
            <ZoomInIcon />
          </IconButton>

          <IconButton onClick={() => setZoom((z) => Math.max(50, z - 10))}>
            <ZoomOutIcon />
          </IconButton>

          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <Divider />

      {/* CONTENT */}
      <DialogContent
        sx={{
          bgcolor: "#f5f6f8",
          height: "100%",
          p: 2
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns:
              selectedEmployees.length >= 2 ? "1fr 1fr" : "1fr",
            gap: 2,
            height: "100%"
          }}
        >
          {selectedEmployees.slice(0, 2).map((emp) => (
            <Box
              key={emp.id}
              sx={{
                bgcolor: "#fff",
                borderRadius: 2,
                border: "1px solid #e0e0e0",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column"
              }}
            >
              {/* EMP HEADER */}
              <Box
                sx={{
                  px: 2,
                  py: 1,
                  borderBottom: "1px solid #eee",
                  fontWeight: 500,
                  bgcolor: "#fafafa"
                }}
              >
                {emp.name} ({emp.emp_id})
              </Box>

              {/* PDF VIEW */}
              <Box sx={{ flex: 1, position: "relative" }}>
                {loading[emp.id] && (
                  <Box
                    sx={{
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    <CircularProgress />
                  </Box>
                )}

                {!loading[emp.id] && blobUrls[emp.id] && (
                  <iframe
                    src={`${blobUrls[emp.id]}#zoom=${zoom}`}
                    title={`pdf-${emp.id}`}
                    style={{
                      width: "100%",
                      height: "100%",
                      border: "none"
                    }}
                  />
                )}

                {!loading[emp.id] && !blobUrls[emp.id] && (
                  <Box
                    sx={{
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#999"
                    }}
                  >
                    No document available
                  </Box>
                )}
              </Box>
            </Box>
          ))}
        </Box>
      </DialogContent>
    </Dialog>
  );
}
