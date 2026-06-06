interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
  isLoading?: boolean;
}

const DeleteConfirmModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = "Xác nhận xoá", 
  message = "Bạn có chắc chắn muốn xoá mục này không? Hành động này không thể hoàn tác.",
  isLoading = false 
}: DeleteConfirmModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-surface rounded-2xl shadow-xl w-full max-w-sm overflow-hidden flex flex-col">
        <div className="p-6 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-error-container/30 text-error flex items-center justify-center mx-auto mb-2">
            <span className="material-symbols-outlined text-[32px]">warning</span>
          </div>
          <h3 className="font-display-sm text-on-surface">{title}</h3>
          <p className="font-body-md text-on-surface-variant">{message}</p>
        </div>
        
        <div className="p-4 border-t border-outline-variant/20 bg-surface-container-lowest flex flex-col-reverse sm:flex-row justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl font-label-md text-on-surface-variant hover:bg-surface-container transition-colors"
            disabled={isLoading}
          >
            Hủy bỏ
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl font-label-md bg-error text-onError hover:bg-error/90 transition-colors shadow-soft-focus disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading && <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>}
            Xoá
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;
