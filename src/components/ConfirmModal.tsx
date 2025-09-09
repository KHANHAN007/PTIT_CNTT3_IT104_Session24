
interface Props {
  onCancel: () => void;
  onConfirm: () => void;
}

function ConfirmModal({ onCancel, onConfirm }: Props) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow p-6 w-[350px]">
        <div className="text-lg font-semibold mb-4">
          Bạn chắc chắn muốn xóa?
        </div>
        <div className="flex gap-3 justify-end">
          <button
            className="bg-gray-300 px-4 py-2 rounded font-semibold"
            onClick={onCancel}
          >
            Hủy
          </button>
          <button
            className="bg-red-600 text-white px-4 py-2 rounded font-semibold"
            onClick={onConfirm}
          >
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
