import React from "react";

const ConfirmModal = ({
  isOpen,
  title = "¿Confirmar eliminación?",
  message,
  confirmText = "Sí, eliminar",
  cancelText = "Cancelar",
  onConfirm,
  onCancel,
  loading = false,
}) => {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.55)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: "16px",
      }}
      onClick={onCancel}
    >
      <div
        style={{
          position: "relative",
          backgroundColor: "#ffffff",
          borderRadius: "18px",
          padding: "28px 32px",
          maxWidth: "420px",
          width: "100%",
          textAlign: "center",
          boxShadow: "0 14px 35px rgba(0, 0, 0, 0.25)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onCancel}
          aria-label="Cerrar ventana"
          style={{
            position: "absolute",
            top: "14px",
            right: "16px",
            background: "transparent",
            border: "none",
            fontSize: "20px",
            color: "#4b5563",
            cursor: "pointer",
          }}
        >
          ×
        </button>

        <h3
          style={{
            margin: "0 0 10px",
            color: "#d99b16",
            fontSize: "1.35rem",
            fontWeight: "700",
          }}
        >
          {title}
        </h3>

        <p
          style={{
            margin: "0 0 22px",
            color: "#374151",
            fontSize: "0.98rem",
            lineHeight: 1.5,
          }}
        >
          {message}
        </p>

        <div
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            style={{
              backgroundColor: "#e5e7eb",
              color: "#1f2937",
              border: "none",
              borderRadius: "10px",
              padding: "10px 20px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            {cancelText}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            style={{
              backgroundColor: "#d99b16",
              color: "#ffffff",
              border: "none",
              borderRadius: "10px",
              padding: "10px 20px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            {loading ? "Eliminando..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
