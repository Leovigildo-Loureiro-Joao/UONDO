import { FiAlertCircle,FiTrash2,FiLogOut,FiSave,FiArchive, FiUserPlus } from 'react-icons/fi';

export type ConfirmActionType = 
  | 'delete' 
  | 'logout' 
  | 'save' 
  | 'archive' 
  | 'publish' 
  | 'invite'
  | 'warning'
  | 'custom';


  
  export const ACTION_ICONS: Record<ConfirmActionType, React.ReactNode> = {
    warning: <FiAlertCircle className="text-3xl text-yellow-600 dark:text-yellow-400" />,
    delete: <FiTrash2 className="text-3xl text-red-600 dark:text-red-400" />,
    logout: <FiLogOut className="text-3xl text-orange-600 dark:text-orange-400" />,
    save: <FiSave className="text-3xl text-blue-600 dark:text-blue-400" />,
    archive: <FiArchive className="text-3xl text-purple-600 dark:text-purple-400" />,
    publish: <FiSave className="text-3xl text-green-600 dark:text-green-400" />,
    invite: <FiUserPlus className="text-3xl text-indigo-600 dark:text-indigo-400" />,
    custom: <FiAlertCircle className="text-3xl text-gray-600 dark:text-gray-400" />
  };
  
  export const ACTION_TITLES: Record<ConfirmActionType, string> = {
    delete: 'Confirmar Exclusão',
    warning: 'Aviso Importante',
    logout: 'Confirmar Saída',
    save: 'Confirmar Salvamento',
    archive: 'Confirmar Arquivamento',
    publish: 'Confirmar Publicação',
    invite: 'Confirmar Convite',
    custom: 'Confirmar Ação'
  };
  