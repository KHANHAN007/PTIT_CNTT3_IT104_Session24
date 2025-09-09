import { Button, Form, Input, Space, Typography } from "antd";
import { PlusOutlined } from "@ant-design/icons";

export default function ContactForm({
  onAdd,
  existingPhones,
}: {
  onAdd: (payload: { name: string; phone: string }) => void;
  existingPhones: Set<string>;
}) {
  const [form] = Form.useForm<{ name: string; phone: string }>();

  const onFinish = (values: { name: string; phone: string }) => {
    onAdd(values);
    form.resetFields();
  };

  return (
    <div
      style={{
        background: "#f6ffed",
        border: "1px solid #b7eb8f",
        borderRadius: 8,
        padding: 16,
      }}
    >
      <Typography.Title level={5} style={{ color: "#237804", margin: 0, marginBottom: 12 }}>
        + Thêm liên hệ mới
      </Typography.Title>

      <Form
        form={form}
        layout="inline"
        onFinish={onFinish}
        style={{ rowGap: 12 }}
        validateTrigger={["onSubmit", "onChange", "onBlur"]}
      >
        <Form.Item
          name="name"
          rules={[
            { required: true, message: "Tên liên hệ không được để trống" },
            { min: 2, message: "Tên tối thiểu 2 ký tự" },
          ]}
        >
          <Input placeholder="Tên liên hệ" allowClear />
        </Form.Item>

        <Form.Item
          name="phone"
          rules={[
            { required: true, message: "Số điện thoại không được để trống" },
            { pattern: /^[0-9]{9,11}$/, message: "Số điện thoại chỉ gồm 9-11 chữ số" },
            {
              validator: (_, value) => {
                if (!value) return Promise.resolve();
                if (existingPhones.has(value)) return Promise.reject("Số điện thoại đã tồn tại");
                return Promise.resolve();
              },
            },
          ]}
        >
          <Input placeholder="Số điện thoại" allowClear />
        </Form.Item>

        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit" icon={<PlusOutlined />}>
              Thêm
            </Button>
            <Button onClick={() => form.resetFields()}>Xóa nhập</Button>
          </Space>
        </Form.Item>
      </Form>
    </div>
  );
}
