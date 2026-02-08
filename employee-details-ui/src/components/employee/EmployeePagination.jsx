import { Pagination } from "@mui/material";

export default function EmployeePagination({
  page,
  totalPages,
  onChange
}) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-end mt-3">
      <Pagination
        page={page}
        count={totalPages}
        onChange={(e, value) => onChange(value)}
        color="primary"
        size="small"
      />
    </div>
  );
}
