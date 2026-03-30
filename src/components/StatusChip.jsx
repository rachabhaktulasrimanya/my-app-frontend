import { Chip } from "@mui/material";

export default function StatusChip({ status }) {

  const colors = {
    PENDING: "warning",
    APPROVED: "success",
    REJECTED: "error",
    COMPLETED: "primary",
    CANCELLED: "default",
  };

  return <Chip label={status} color={colors[status]} />;
}