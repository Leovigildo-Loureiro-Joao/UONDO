import type { ConfirmModalProps } from "@/components/comfirm-modal/props";
import { ConfirmModal } from '../components/comfirm-modal/ComfirmModal';
import { useState } from "react";

export const useConfirmModal = () => {
  const [modalState, setModalState] = useState({
    isOpen: false,
    props: {
      onConfirm: () => {},
      message: ''
    } as Omit<ConfirmModalProps, 'isOpen'>
  });

  const confirm = (props: Omit<ConfirmModalProps, 'isOpen'>): Promise<boolean> => {
    return new Promise((resolve) => {
      setModalState({
        isOpen: true,
        props: {
          ...props,
          onConfirm: () => {
            props.onConfirm();
            resolve(true);
            setModalState({ isOpen: false, props: { onConfirm: () => {}, message: '' } });
          },
          onClose: () => {
            resolve(false);
            setModalState({ isOpen: false, props: { onConfirm: () => {}, message: '' } });
          }
        }
      });
    });
  };

  const ModalComponent = () => (
    <ConfirmModal
      isOpen={modalState.isOpen}
      onClose={() => {
        modalState.props.onClose?.();
        setModalState({ isOpen: false, props: { onConfirm: () => {}, message: '' } });
      }}
      {...modalState.props}
    />
  );

  return { confirm, ModalComponent };
};
