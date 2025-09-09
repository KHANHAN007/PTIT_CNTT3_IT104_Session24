import{ useEffect, useMemo, useState } from "react";
import {
  App as AntApp,
  Card,
  ConfigProvider,
  Typography,
  Form,
} from "antd";
import { ContactsTwoTone } from "@ant-design/icons";
import viVN from "antd/locale/vi_VN";
import ContactForm from "./components/ContactForm";
import ContactTable from "./components/ContactTable";
import EditContactModal from "./components/EditContactModal";
export type Contact = {
  id: string;
  name: string;
  phone: string;
};

const LS_KEY = "contacts";

export default function App() {
  return (
    <ConfigProvider locale={viVN} theme={{ token: { colorPrimary: "#389e0d" } }}>
      <AntApp>
        <ContactManager />
      </AntApp>
    </ConfigProvider>
  );
}

function ContactManager() {
  const { message, modal } = AntApp.useApp();

  const loadContacts = (): Contact[] => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      return raw ? (JSON.parse(raw) as Contact[]) : [];
    } catch {
      return [];
    }
  };
  const saveContacts = (list: Contact[]) => {
    localStorage.setItem(LS_KEY, JSON.stringify(list));
  };

  const [list, setList] = useState<Contact[]>(() => {
    const fromLs = loadContacts();
    if (fromLs.length) return fromLs;
    return [
      { id: crypto.randomUUID(), name: "Nguyễn Văn A", phone: "0912345678" },
      { id: crypto.randomUUID(), name: "Trần Thị B", phone: "0987654321" },
      { id: crypto.randomUUID(), name: "Lê Văn C", phone: "0901234567" },
    ];
  });

  useEffect(() => {
    saveContacts(list);
  }, [list]);

  const phones = useMemo(() => new Set(list.map((x) => x.phone)), [list]);

  const [editing, setEditing] = useState<Contact | null>(null);
  const [editForm] = Form.useForm<{ name: string; phone: string }>();

  // thêm mới
  const addContact = (payload: { name: string; phone: string }) => {
    const name = payload.name.trim();
    const phone = payload.phone.trim();
    if (!name || !phone) {
      message.error("Vui lòng nhập đầy đủ thông tin");
      return;
    }
    if (!/^[0-9]{9,11}$/.test(phone)) {
      message.error("Số điện thoại chỉ gồm 9-11 chữ số");
      return;
    }
    if (phones.has(phone)) {
      message.error("Số điện thoại đã tồn tại");
      return;
    }
    setList((s) => [...s, { id: crypto.randomUUID(), name, phone }]);
    message.success("Đã thêm liên hệ");
  };

  // xóa
  const askDelete = (record: Contact) => {
    modal.confirm({
      title: `Xóa liên hệ "${record.name}"?`,
      centered: true,
      okText: "Xóa",
      okType: "danger",
      cancelText: "Hủy",
      onOk: () => {
        setList((s) => s.filter((x) => x.id !== record.id));
        message.success("Đã xóa");
      },
    });
  };

  const startEdit = (record: Contact) => {
    setEditing(record);
    editForm.setFieldsValue({ name: record.name, phone: record.phone });
  };

  const submitEdit = async () => {
    const values = await editForm.validateFields();
    const name = values.name.trim();
    const phone = values.phone.trim();

    if (!/^[0-9]{9,11}$/.test(phone)) {
      editForm.setFields([{ name: "phone", errors: ["Số điện thoại chỉ gồm 9-11 chữ số"] }]);
      return;
    }
    const duplicated = list.some((c) => c.phone === phone && c.id !== editing?.id);
    if (duplicated) {
      editForm.setFields([{ name: "phone", errors: ["Số điện thoại đã tồn tại"] }]);
      return;
    }

    setList((s) => s.map((c) => (c.id === editing!.id ? { ...c, name, phone } : c)));
    setEditing(null);
    message.success("Đã cập nhật");
  };

  return (
    <Card
      style={{ maxWidth: 900, margin: "15px auto", borderRadius: 12 }}
      headStyle={{ background: "#2E8B57", color: "#fff", borderRadius: "12px 12px 0 0" }}
      title={
        <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#fff", justifyContent:"center" }}>
          <ContactsTwoTone twoToneColor="#ffffff" />
          <Typography.Text style={{ color: "#fff", fontWeight: 700, fontSize: 24 }}>
            Quản Lý Liên Hệ
          </Typography.Text>
        </div>
      }
    >
      <ContactForm onAdd={addContact} existingPhones={phones} />

      <div style={{ height: 16 }} />

      <ContactTable data={list} onEdit={startEdit} onDelete={askDelete} />

      <EditContactModal
        editing={editing}
        editForm={editForm}
        onCancel={() => setEditing(null)}
        onSubmit={submitEdit}
      />
    </Card>
  );
}
