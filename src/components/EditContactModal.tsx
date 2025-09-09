import { Form, Input, Modal } from "antd";
import type { Contact } from "../App";

export default function EditContactModal({
  editing,
  editForm,
  onCancel,
  onSubmit,
}: {
  editing: Contact | null;
  editForm: any;
  onCancel: () => void;
  onSubmit: () => void;
}) {
  return (
    <Modal
      title="Cập nhật liên hệ"
      open={!!editing}
      onCancel={onCancel}
      onOk={onSubmit}
      okText="Cập nhật"
      cancelText="Hủy"
    >
      <Form form={editForm} layout="vertical" validateTrigger={["onSubmit", "onChange", "onBlur"]}>
        <Form.Item
          name="name"
          label="Tên liên hệ"
          rules={[
            { required: true, message: "Không được để trống" },
            { min: 2, message: "Tối thiểu 2 ký tự" },
          ]}
        >
          <Input placeholder="Nhập tên" />
        </Form.Item>
        <Form.Item
          name="phone"
          label="Số điện thoại"
          rules={[
            { required: true, message: "Không được để trống" },
            { pattern: /^[0-9]{9,11}$/, message: "Chỉ gồm 9-11 chữ số" },
          ]}
        >
          <Input placeholder="Nhập số điện thoại" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
