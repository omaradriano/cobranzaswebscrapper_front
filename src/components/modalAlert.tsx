import { createPortal } from "react-dom";
import styled, { keyframes } from "styled-components";
import Icon from "./icon";
import {
  sectionTheme__css,
  sectionBorderTheme__css,
  textTheme__css,
} from "../styles/CssComponents";
import { useContext } from "react";
import { AlertContext } from "../Context/ContextConfig";
import type { AlertOptions } from "../customHooks/useModalAlert";

const Alert: React.FC = () => {
  const alert = useContext(AlertContext);

  if (!alert?.showAlert) return null;

  const isError = alert.alertOptions.type === "error";

  const handleCancel = () => {
    alert.setShowAlert(false);
    alert.setAlertOptions({ message: "", title: "", type: "error" });
  };

  const handleConfirm = () => {
    alert.setShowAlert(false);
    alert.alertOptions.onConfirm?.();
    alert.setAlertOptions({ message: "", title: "", type: "error" });
  };

  return createPortal(
    <Overlay>
      <ModalCard>
        {/* Ícono */}
        <IconWrapper $type={alert.alertOptions.type}>
          <Icon
            iconName={isError ? "ErrorOutline" : "CheckCircle"}
            size={28}
            customColor={isError ? "#ef4444" : "#22c55e"}
          />
        </IconWrapper>

        {/* Header */}
        <ModalHeader>
          <ModalTitle>{alert.alertOptions.title}</ModalTitle>
          <CloseBtn onClick={handleCancel} aria-label="Cerrar">
            <Icon iconName="Close" size={18} />
          </CloseBtn>
        </ModalHeader>

        {/* Body */}
        <ModalMessage>{alert.alertOptions.message}</ModalMessage>

        {/* Footer */}
        <ModalFooter>
          <CancelButton onClick={handleCancel}>Cancelar</CancelButton>
          <ConfirmButton $type={alert.alertOptions.type} onClick={handleConfirm}>
            Aceptar
          </ConfirmButton>
        </ModalFooter>
      </ModalCard>
    </Overlay>,
    document.body,
  );
};

// ── Animations ────────────────────────────────────────────────────────────────
const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

const slideUp = keyframes`
  from { opacity: 0; transform: translateY(16px) scale(0.97); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
`;

// ── Styles ────────────────────────────────────────────────────────────────────
const Overlay = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(4, 4, 4, 0.55);
  backdrop-filter: blur(4px);
  z-index: 1000;
  padding: 1rem;
  animation: ${fadeIn} 0.18s ease;
`;

const ModalCard = styled.div`
  ${sectionTheme__css}
  ${sectionBorderTheme__css}
  width: 100%;
  max-width: 420px;
  border-radius: 16px;
  padding: 1.75rem 1.75rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.28);
  animation: ${slideUp} 0.22s ease;
`;

const IconWrapper = styled.div<{ $type: AlertOptions["type"] }>`
  width: 52px;
  height: 52px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${(p) =>
    p.$type === "error" ? "rgba(239,68,68,0.1)" : "rgba(34,197,94,0.1)"};
  border: 1.5px solid
    ${(p) =>
      p.$type === "error" ? "rgba(239,68,68,0.3)" : "rgba(34,197,94,0.3)"};
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
`;

const ModalTitle = styled.h3`
  ${textTheme__css}
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: -0.2px;
  line-height: 1.3;
`;

const CloseBtn = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  border-radius: 6px;
  padding: 2px;
  flex-shrink: 0;
  color: #888;
  transition: background 0.15s;

  &:hover {
    background: ${(p) =>
      p.theme.mode === "Dark" ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"};
  }
`;

const ModalMessage = styled.p`
  font-size: 0.9rem;
  color: #888;
  line-height: 1.65;
`;

const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 0.6rem;
  margin-top: 0.25rem;
`;

const CancelButton = styled.button`
  padding: 0.6rem 1.1rem;
  border-radius: 10px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid
    ${(p) =>
      p.theme.mode === "Dark" ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)"};
  background: ${(p) =>
    p.theme.mode === "Dark" ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"};
  ${textTheme__css}
  transition: background 0.15s;

  &:hover {
    background: ${(p) =>
      p.theme.mode === "Dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)"};
  }
`;

const ConfirmButton = styled.button<{ $type: AlertOptions["type"] }>`
  padding: 0.6rem 1.1rem;
  border-radius: 10px;
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
  border: none;
  color: #fff;
  background: ${(p) => (p.$type === "error" ? "#ef4444" : "#155dfc")};
  transition: opacity 0.15s, transform 0.12s;

  &:hover {
    opacity: 0.88;
    transform: translateY(-1px);
  }
  &:active {
    transform: translateY(0);
  }
`;

export default Alert;
