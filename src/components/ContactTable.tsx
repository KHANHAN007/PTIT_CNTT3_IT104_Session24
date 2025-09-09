import { Button, Space, Table, Typography } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import type { Contact } from "../App";

export default function ContactTable({
  data,
  onEdit,
  onDelete,
  loading,
}: {
  data: Contact[];
  onEdit: (record: Contact) => void;
  onDelete: (record: Contact) => void;
  loading?: boolean;
}) {
  const columns: ColumnsType<Contact> = [
    { title: "Tên liên hệ", dataIndex: "name", key: "name" },
    { title: "Số điện thoại", dataIndex: "phone", key: "phone", width: 180 },
    {
      title: "Hành động",
      key: "action",
      align: "right",
      width: 200,
      render: (_, record) => (
        <Space>
          <Button type="primary" icon={<EditOutlined />} onClick={() => onEdit(record)}>
            Sửa
          </Button>
          <Button danger icon={<DeleteOutlined />} onClick={() => onDelete(record)}>
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ background: "#fff", borderRadius: 8, border: "1px solid #f0f0f0" }}>
      <div
        style={{
          padding: "12px 16px",
          borderBottom: "1px solid #f0f0f0",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <Typography.Title level={5} style={{ margin: 0, color: "#389e0d" }}>
          Danh sách liên hệ
        </Typography.Title>
      </div>

      <Table<Contact>
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={{
          pageSize: 5,
          showSizeChanger: false,
          position: ["bottomCenter"],
        }}
      />
    </div>
  );
}
