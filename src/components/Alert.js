// "use client";

// import { useEffect } from "react";

// export default function Alert({
//   type = "info",
//   message,
//   onClose,
//   autoClose = 5000,
// }) {
//   useEffect(() => {
//     if (autoClose && onClose) {
//       const timer = setTimeout(onClose, autoClose);
//       return () => clearTimeout(timer);
//     }
//   }, [autoClose, onClose]);

//   const getStyles = () => {
//     switch (type) {
//       case "success":
//         return { bg: "#d4edda", color: "#155724", border: "#c3e6cb" };
//       case "error":
//         return { bg: "#f8d7da", color: "#721c24", border: "#f5c6cb" };
//       case "warning":
//         return { bg: "#fff3cd", color: "#856404", border: "#ffeeba" };
//       default:
//         return { bg: "#d1ecf1", color: "#0c5460", border: "#bee5eb" };
//     }
//   };

//   const styles = getStyles();

//   return (
//     <div
//       style={{
//         padding: "1rem",
//         background: styles.bg,
//         color: styles.color,
//         border: `1px solid ${styles.border}`,
//         borderRadius: "8px",
//         marginBottom: "1rem",
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//       }}
//     >
//       <span>{message}</span>
//       {onClose && (
//         <button
//           onClick={onClose}
//           style={{
//             background: "none",
//             border: "none",
//             fontSize: "18px",
//             cursor: "pointer",
//             color: styles.color,
//           }}
//         >
//           ×
//         </button>
//       )}
//     </div>
//   );
// }

"use client";

import { useEffect } from "react";

export default function Alert({
  type = "info",
  message,
  onClose,
  autoClose = 5000,
}) {
  useEffect(() => {
    if (autoClose && onClose) {
      const timer = setTimeout(onClose, autoClose);
      return () => clearTimeout(timer);
    }
  }, [autoClose, onClose]);

  const getStyles = () => {
    switch (type) {
      case "success":
        return {
          background: "#d4edda",
          color: "#155724",
          border: "1px solid #c3e6cb",
        };
      case "error":
        return {
          background: "#f8d7da",
          color: "#721c24",
          border: "1px solid #f5c6cb",
        };
      case "warning":
        return {
          background: "#fff3cd",
          color: "#856404",
          border: "1px solid #ffeeba",
        };
      default:
        return {
          background: "#cce5ff",
          color: "#004085",
          border: "1px solid #b8daff",
        };
    }
  };

  const styles = getStyles();

  return (
    <div
      style={{
        ...styles,
        padding: "1rem",
        borderRadius: "8px",
        marginBottom: "1rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <span>{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          style={{
            background: "none",
            border: "none",
            fontSize: "20px",
            cursor: "pointer",
            color: "inherit",
            padding: "0 0.5rem",
          }}
        >
          ×
        </button>
      )}
    </div>
  );
}
