import{ useState, useEffect } from "react";
import VocabForm from "./components/VocabForm";
import VocabTable from "./components/VocabTable";
import ConfirmModal from "./components/ConfirmModal";

export interface Vocab {
  id: string;
  en: string;
  vi: string;
}

const initialVocabs: Vocab[] = [
  { id: crypto.randomUUID(), en: "Apple", vi: "Quả táo" },
  { id: crypto.randomUUID(), en: "Book", vi: "Sách" },
  { id: crypto.randomUUID(), en: "Computer", vi: "Máy tính" },
  { id: crypto.randomUUID(), en: "Hello", vi: "Xin chào" },
];

function App() {
  const [vocabs, setVocabs] = useState<Vocab[]>(() => {
    const saved = localStorage.getItem("vocabs");
    return saved ? JSON.parse(saved) : initialVocabs;
  });

  const [modal, setModal] = useState<{ open: boolean; id: string | null }>({
    open: false,
    id: null,
  });

  const [editId, setEditId] = useState<string | null>(null);
  const [editEn, setEditEn] = useState("");
  const [editVi, setEditVi] = useState("");

  useEffect(() => {
    localStorage.setItem("vocabs", JSON.stringify(vocabs));
  }, [vocabs]);

  // Thêm
  const handleAdd = (en: string, vi: string) => {
    setVocabs([...vocabs, { id: crypto.randomUUID(), en, vi }]);
  };

  // Sửa
  const handleEdit = (vocab: Vocab) => {
    setEditId(vocab.id);
    setEditEn(vocab.en);
    setEditVi(vocab.vi);
  };

  const handleUpdate = (en: string, vi: string) => {
    if (!editId) return;
    setVocabs(
      vocabs.map((v) =>
        v.id === editId ? { ...v, en: en.trim(), vi: vi.trim() } : v
      )
    );
    setEditId(null);
    setEditEn("");
    setEditVi("");
  };

  // Xóa
  const handleDelete = (id: string) => {
    setVocabs(vocabs.filter((v) => v.id !== id));
    setModal({ open: false, id: null });
  };

  // Phân trang giao diện (giữ đơn giản)
  const pageSize = 4;
  const totalPage = Math.ceil(vocabs.length / pageSize);
  const page = 1;
  const displayVocabs = vocabs.slice(0, pageSize);

  return (
    <div className="bg-gray-100 min-h-screen py-6">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow p-6">
        <div className="bg-green-700 rounded-t-lg py-4 px-6 flex items-center justify-center">
          <span className="text-2xl text-white font-bold flex items-center gap-2">
            <span className="text-3xl">📚</span> Quản Lý Từ Vựng
          </span>
        </div>

        {/* Form thêm/sửa */}
        <VocabForm
          onAdd={handleAdd}
          onUpdate={handleUpdate}
          editId={editId}
          editEn={editEn}
          editVi={editVi}
          setEditEn={setEditEn}
          setEditVi={setEditVi}
        />

        {/* Bảng danh sách */}
        <VocabTable
          vocabs={displayVocabs}
          onEdit={handleEdit}
          onOpenDelete={(id) => setModal({ open: true, id })}
          page={page}
          totalPage={totalPage}
        />
      </div>

      {/* Modal xác nhận */}
      {modal.open && (
        <ConfirmModal
          onCancel={() => setModal({ open: false, id: null })}
          onConfirm={() => modal.id && handleDelete(modal.id)}
        />
      )}
    </div>
  );
}

export default App;
