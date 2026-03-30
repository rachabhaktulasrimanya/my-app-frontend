import Swal from "sweetalert2";

export const showSuccess = (message) => {
  return Swal.fire({
    icon: "success",
    title: "Success",
    text: message,
    confirmButtonColor: "#7bb6d4"
  });
};

export const showError = (message) => {
  return Swal.fire({
    icon: "error",
    title: "Error",
    text: message,
    confirmButtonColor: "#ef4444"
  });
};

export const showWarning = (message) => {
  return Swal.fire({
    icon: "warning",
    title: "Warning",
    text: message,
    confirmButtonColor: "#f59e0b"
  });
};

export const confirmAction = async (message) => {
  const result = await Swal.fire({
    icon: "warning",
    title: "Are you sure?",
    text: message,
    showCancelButton: true,
    confirmButtonColor: "#ef4444",
    cancelButtonColor: "#94a3b8",
    confirmButtonText: "Yes",
    cancelButtonText: "Cancel"
  });

  return result.isConfirmed;
};