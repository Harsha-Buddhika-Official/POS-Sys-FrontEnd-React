import CheckCircleOutlined from "@mui/icons-material/CheckCircleOutlined";

export function Toast({ message }: { message: string }) {
  return (
    <div role="status" className="fixed bottom-20 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-lg bg-neutral-800 px-6 py-3 text-white shadow-lg md:bottom-6">
      <CheckCircleOutlined fontSize="small" className="text-primary-soft" />
      {message}
    </div>
  );
}