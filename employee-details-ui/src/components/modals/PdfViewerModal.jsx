import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  CircularProgress
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useEffect, useState } from "react";

export default function PdfViewerModal({ open, onClose, pdfUrl }) {
  const [blobUrl, setBlobUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open || !pdfUrl) return;

    let active = true;
    let localBlobUrl = null;

    setLoading(true);
    setBlobUrl(null);

    fetch(pdfUrl)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load PDF");
        return res.blob();
      })
      .then((blob) => {
        if (!active) return;
        localBlobUrl = URL.createObjectURL(blob);
        setBlobUrl(localBlobUrl);
      })
      .catch(console.error)
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      if (localBlobUrl) URL.revokeObjectURL(localBlobUrl);
    };
  }, [open, pdfUrl]);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle sx={{ display: "flex", justifyContent: "space-between" }}>
        View Document
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers sx={{ height: "80vh", p: 0 }}>
        {loading && (
          <div className="flex justify-center items-center h-full">
            <CircularProgress />
          </div>
        )}

        {!loading && blobUrl && (
          <iframe
            src={blobUrl}
            width="100%"
            height="100%"
            style={{ border: "none" }}
            title="PDF Viewer"
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
