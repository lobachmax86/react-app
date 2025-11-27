import React, { useState } from "react";

function ModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <div>
      <h2>Задание 5: Модальное окно</h2>
      <button onClick={openModal}>Открыть модальное окно</button>

      {isOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(27, 27, 27, 0.5)",
              padding: "20px",
              borderRadius: "8px",
              minWidth: "300px",
              position: "relative",
            }}
          >
            <button
              onClick={closeModal}
              style={{
                position: "absolute",
                top: "5px",
                right: "5px",
                border: "none",
                background: "transparent",
                fontSize: "18px",
                cursor: "pointer",
              }}
            >
              ×
            </button>
            <p>Модальное окно</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default ModalExample;
