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
  const [isLoading, setIsLoading] = useState(false);

  const closeModal = () => {
    setIsLoading(false);
    setModalState({ isOpen: false, props: { onConfirm: () => {}, message: '' } });
  };

  const confirm = (props: Omit<ConfirmModalProps, 'isOpen' | 'isLoading'> & { onConfirm: () => void | Promise<void> }): Promise<boolean> => {
    return new Promise((resolve) => {
      setIsLoading(false);
      setModalState({
        isOpen: true,
        props: {
          ...props,
          onConfirm: async () => {
            if (isLoading) return;
            setIsLoading(true);
            try {
              await props.onConfirm();
              closeModal();
              resolve(true);
            } catch {
              // a ação (ex.: actionAtender) já regista o erro no ecrã;
              // fecha o modal e devolve false para não deixar a UI pendurada
              closeModal();
              resolve(false);
            }
          },
          onClose: () => {
            if (isLoading) return;
            closeModal();
            resolve(false);
          }
        } as Omit<ConfirmModalProps, 'isOpen'>
      });
    });
  };

  const ModalComponent = () => (
    <ConfirmModal
      {...modalState.props}
      isOpen={modalState.isOpen}
      isLoading={isLoading || modalState.props.isLoading}
      onClose={() => {
        if (isLoading) return;
        modalState.props.onClose?.();
      }}
      onConfirm={() => {
        void modalState.props.onConfirm();
      }}
    />
  );

  return { confirm, ModalComponent };
};
