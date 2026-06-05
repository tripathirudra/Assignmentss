export default function ErrorCard({
  message =
    "Check your Supabase environment variables and try again.",
}: {
  message?: string;
}) {
  return (
    <div
      className="col-span-12 rounded-2xl p-6 text-center"
      style={{
        background: "rgba(255,100,100,0.05)",
        border: "1px solid rgba(255,100,100,0.15)",
        color: "var(--text2)",
        fontSize: 14,
      }}
    >
      <p style={{ fontSize: 16, fontWeight: 600, color: "#ff6b6b", marginBottom: 6 }}>
        Could not load courses
      </p>
      <p>{message}</p>
    </div>
  );
}
