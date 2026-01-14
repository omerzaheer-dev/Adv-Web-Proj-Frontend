// // "use client";

// // export default function Modal({ isOpen, onClose, title, children }) {
// //   if (!isOpen) return null;

// //   return (
// //     <div
// //       style={{
// //         position: "fixed",
// //         inset: 0,
// //         background: "rgba(0,0,0,0.6)",
// //         display: "flex",
// //         alignItems: "center",
// //         justifyContent: "center",
// //         zIndex: 1000,
// //         backdropFilter: "blur(4px)",
// //       }}
// //       onClick={onClose}
// //     >
// //       <div
// //         style={{
// //           background: "white",
// //           padding: "2rem",
// //           borderRadius: "12px",
// //           width: "100%",
// //           maxWidth: "500px",
// //           maxHeight: "90vh",
// //           overflow: "auto",
// //           boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
// //         }}
// //         onClick={(e) => e.stopPropagation()}
// //       >
// //         <div
// //           style={{
// //             display: "flex",
// //             justifyContent: "space-between",
// //             alignItems: "center",
// //             marginBottom: "1.5rem",
// //           }}
// //         >
// //           <h2 style={{ margin: 0, color: "#1a1a2e", fontSize: "20px" }}>
// //             {title}
// //           </h2>
// //           <button
// //             onClick={onClose}
// //             style={{
// //               background: "none",
// //               border: "none",
// //               fontSize: "24px",
// //               cursor: "pointer",
// //               color: "#666",
// //               padding: "0.25rem",
// //               lineHeight: 1,
// //             }}
// //           >
// //             ×
// //           </button>
// //         </div>
// //         {children}
// //       </div>
// //     </div>
// //   );
// // }

// "use client";

// export default function Modal({ isOpen, onClose, title, children }) {
//   if (!isOpen) return null;

//   return (
//     <div
//       style={{
//         position: "fixed",
//         inset: 0,
//         background: "rgba(0,0,0,0.5)",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         zIndex: 1000,
//       }}
//       onClick={onClose}
//     >
//       <div
//         style={{
//           background: "white",
//           padding: "2rem",
//           borderRadius: "12px",
//           width: "100%",
//           maxWidth: "500px",
//           maxHeight: "90vh",
//           overflow: "auto",
//         }}
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div
//           style={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             marginBottom: "1.5rem",
//           }}
//         >
//           <h2 style={{ margin: 0, color: "#333" }}>{title}</h2>
//           <button
//             onClick={onClose}
//             style={{
//               background: "none",
//               border: "none",
//               fontSize: "24px",
//               cursor: "pointer",
//               color: "#666",
//             }}
//           >
//             ×
//           </button>
//         </div>
//         {children}
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect } from "react";

export default function Modal({ isOpen, onClose, title, children }) {
  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: "1rem",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "white",
          padding: "2rem",
          borderRadius: "12px",
          width: "100%",
          maxWidth: "500px",
          maxHeight: "90vh",
          overflow: "auto",
          boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1.5rem",
            paddingBottom: "1rem",
            borderBottom: "1px solid #eee",
          }}
        >
          <h2 style={{ margin: 0, color: "#1a1a2e", fontSize: "20px" }}>
            {title}
          </h2>
          <button
            onClick={onClose}
            style={{
              background: "#f0f0f0",
              border: "none",
              fontSize: "20px",
              cursor: "pointer",
              color: "#666",
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
