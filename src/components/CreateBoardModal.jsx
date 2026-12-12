import { Form, Input, Modal, Select } from 'antd';

const backgroundOptions = [
    { label: 'Blue', value: '#1677ff' },
    { label: 'Green', value: '#389e0d' },
    { label: 'Red', value: '#cf1322' },
    { label: 'Purple', value: '#722ed1' },
    { label: 'Orange', value: '#d46b08' },
    { label: 'Gray', value: '#595959' }
];

const CreateBoardModal = ({ open, form, onCancel, onCreate }) => (
    <Modal
        title="Create Board"
        open={open}
        onOk={() => form.submit()}
        onCancel={onCancel}
        okText="Create"
        afterClose={() => form.resetFields()}
    >
        <Form form={form} layout="vertical" onFinish={onCreate}>
            <Form.Item
                label="Board Name"
                name="name"
                rules={[{
                    required: true,
                    whitespace: true,
                    message: 'Please enter a valid board name!'
                }]}
            >
                <Input placeholder="Enter board name" />
            </Form.Item>

            <Form.Item
                label="Background Color"
                name="background"
                rules={[{
                    required: true,
                    message: 'Please select a background color!'
                }]}
            >
                <Select
                    placeholder="Select background color"
                    options={backgroundOptions}
                />
            </Form.Item>
        </Form>
    </Modal>
);

export default CreateBoardModal;
