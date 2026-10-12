import type { ConfirmActionType } from "./contents";

export interface ConfirmModalProps {
  isOpen: boolean;
  onClose?: () => void;
  onConfirm: () => void | Promise<void>;
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: ConfirmActionType;
  isDestructive?: boolean;
  isLoading?: boolean;
  customIcon?: React.ReactNode;
}