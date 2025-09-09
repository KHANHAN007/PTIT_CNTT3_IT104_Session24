import React, { useState } from "react";

interface Props {
  onAdd: (en: string, vi: string) => void;
  onUpdate: (en: string, vi: string) => void;
  editId: string | null;
  editEn: string;
  editVi: string;
  setEditEn: React.Dispatch<React.SetStateAction<string>>;
  setEditVi: React.Dispatch<React.SetStateAction<string>>;
}

function VocabForm({
  onAdd,
  onUpdate,
  editId,
  editEn,
  editVi,
  setEditEn,
  setEditVi,
}: Props) {
  const [en, setEn] = useState("");
  const [vi, setVi] = useState("");
  const [error, setError] = useState<{ en?: string; vi?: string }>({});

  const handleAddClick = () => {
    if (!en.trim()) return setError({ en: "Không được để trống!" });
    if (!vi.trim()) return setError({ vi: "Không được để trống!" });
    onAdd(en.trim(), vi.trim());
    setEn("");
    setVi("");
    setError({});
  };

  const handleUpdateClick = () => {
    if (!editEn.trim()) return setError({ en: "Không được để trống!" });
    if (!editVi.trim()) return setError({ vi: "Không được để trống!" });
    onUpdate(editEn.trim(), editVi.trim());
    setError({});
  };

  return (
    <div className="mt-6 mb-2">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-green-700 font-semibold text-lg flex items-center gap-2">
          <span className="text-xl">➕</span> Thêm từ mới
        </span>
      </div>
      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Từ tiếng Anh"
          className="border rounded px-3 py-2 flex-1"
          value={editId ? editEn : en}
          onChange={(e) => {
            editId ? setEditEn(e.target.value) : setEn(e.target.value);
            setError({});
          }}
        />
        <input
          type="text"
          placeholder="Nghĩa tiếng Việt"
          className="border rounded px-3 py-2 flex-1"
          value={editId ? editVi : vi}
          onChange={(e) => {
            editId ? setEditVi(e.target.value) : setVi(e.target.value);
            setError({});
          }}
        />
        {editId ? (
          <button
            className="bg-blue-600 text-white px-5 py-2 rounded font-semibold"
            onClick={handleUpdateClick}
          >
            Cập nhật
          </button>
        ) : (
          <button
            className="bg-green-700 text-white px-5 py-2 rounded font-semibold"
            onClick={handleAddClick}
          >
            Thêm
          </button>
        )}
      </div>
      <div className="flex gap-3 mt-1">
        <span className="text-red-500 text-sm flex-1">{error.en}</span>
        <span className="text-red-500 text-sm flex-1">{error.vi}</span>
      </div>
    </div>
  );
}

export default VocabForm;
