import type { Vocab } from "../App";

interface Props {
  vocabs: Vocab[];
  onEdit: (vocab: Vocab) => void;
  onOpenDelete: (id: string) => void;
  page: number;
  totalPage: number;
}

function VocabTable({ vocabs, onEdit, onOpenDelete, page }: Props) {
  return (
    <div className="mt-6">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-green-700 font-semibold text-lg flex items-center gap-2">
          <span className="text-xl">📋</span> Danh sách từ vựng
        </span>
      </div>
      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr className="bg-green-100">
            <th className="py-2 px-3 text-left">Từ tiếng Anh</th>
            <th className="py-2 px-3 text-left">Nghĩa tiếng Việt</th>
            <th className="py-2 px-3 text-center">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {vocabs.map((vocab) => (
            <tr key={vocab.id} className="border-b">
              <td className="py-2 px-3">{vocab.en}</td>
              <td className="py-2 px-3">{vocab.vi}</td>
              <td className="py-2 px-3 text-center">
                <button
                  className="bg-blue-600 text-white px-3 py-1 rounded mr-2"
                  onClick={() => onEdit(vocab)}
                >
                  📝 Sửa
                </button>
                <button
                  className="bg-red-600 text-white px-3 py-1 rounded"
                  onClick={() => onOpenDelete(vocab.id)}
                >
                  🗑️ Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* Phân trang */}
      <div className="flex justify-center items-center gap-2 mt-4">
        <button className="border px-2 py-1 rounded bg-white" disabled>
          &lt;
        </button>
        <span className="font-semibold">{page}</span>
        <button className="border px-2 py-1 rounded bg-white" disabled>
          &gt;
        </button>
      </div>
    </div>
  );
}

export default VocabTable;
