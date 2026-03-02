import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Select,
  MenuItem,
  Typography
} from "@mui/material";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { uploadDocument, getDocuments ,deleteDocument } from "../../api/api";
import PdfViewerModal from "./PdfViewerModal";



export default function DocumentUploadModal({
  open,
  onClose,
  employee,
  onSuccess
}) {
  const [existingDocs, setExistingDocs] = useState([]);
  const [documentType, setDocumentType] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [viewerOpen, setViewerOpen] = useState(false);


  // 🔥 Load documents for this employee
  useEffect(() => {
    if (!employee || !open) return;

    setDocumentType(employee.document_type || "PAN");

    getDocuments(employee.id)
      .then((docs) => setExistingDocs(docs))
      .catch(() => toast.error("Failed to load documents"));
  }, [employee, open]);

  // 🔍 Check if selected type already uploaded
  const existingDoc = existingDocs.find(
    (d) => d.document_type === documentType
  );

  console.log(existingDoc,'existingDoc---');
  

  

  // 📤 Upload / Replace document
  const handleUpload = async () => {
    if (!documentType) {
      toast.error("Select document type");
      return;
    }

    if (!file) {
      toast.error("Please select a file");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("employee", employee.id);
      formData.append("document_type", documentType);
      formData.append("file", file);

      await uploadDocument(formData);

      toast.success(
        existingDoc
          ? `${documentType} replaced successfully`
          : `${documentType} uploaded successfully`
      );

      // 🔥 reload documents after upload
      const updatedDocs = await getDocuments(employee.id);
      setExistingDocs(updatedDocs);
      onSuccess && onSuccess();

      setFile(null);
      onClose();
    } catch (err) {
      toast.error("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  if (!employee) return null;

  return (
    <>
   
      <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
        <DialogTitle>
          Upload Document – {employee.name}
        </DialogTitle>

        <DialogContent className="space-y-4 mt-2">
          {/* DOCUMENT TYPE */}
          <Select
            fullWidth
            value={documentType}
            onChange={(e) => setDocumentType(e.target.value)}
          >
            <MenuItem value="PAN">PAN Card</MenuItem>
            <MenuItem value="AADHAAR">Aadhaar</MenuItem>
            <MenuItem value="JOINING">Joining Letter</MenuItem>
            <MenuItem value="OFFER">Offer Letter</MenuItem>
          </Select>

          {/* 🔥 EXISTING FILE INFO */}
          {existingDoc && (
            <>
              <Typography variant="body2" color="warning.main">
                Already uploaded: <strong>{existingDoc.file.split("/").pop()}</strong>
              </Typography>

              <Button
                size="small"
                onClick={() => setViewerOpen(true)}
              >
                View Document
              </Button>
            </>
          )}


          {existingDoc && (
            <Button
              color="error"
              onClick={async () => {
                await deleteDocument(existingDoc.id);
                toast.success("Document deleted");
                onSuccess();
                onClose();
              }}
            >
              Delete Document
            </Button>
          )}


          {/* FILE INPUT */}
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose} disabled={loading}>
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleUpload}
            disabled={loading}
          >
            {existingDoc ? "Replace" : "Upload"}
          </Button>
        </DialogActions>
      </Dialog>

     

      {/* <PdfViewerModal
        open={viewerOpen}
        onClose={() => setViewerOpen(false)}
        pdfPath={existingDoc ? existingDoc.file : null}
      /> */}


      <PdfViewerModal
        open={viewerOpen}
        onClose={() => setViewerOpen(false)}
        pdfUrl={
          existingDoc
            ? `http://127.0.0.1:8009/media/${existingDoc.file.startsWith("/") ? "" : "/"}${existingDoc.file}`
            : null
        }
      />



     </>

    
    
  );
}
