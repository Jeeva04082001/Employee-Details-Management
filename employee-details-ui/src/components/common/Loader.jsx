import CircularProgress from "@mui/material/CircularProgress";

export default function Loader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-white/70 z-50">
      <CircularProgress />
    </div>
  );
}
