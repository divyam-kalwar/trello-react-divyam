
import { Alert, Form, Input, Modal, Select } from 'antd';

const CreateBoardModal = ({
    open,
    form,
    onCancel,
    onCreate,
    backgrounds,
    backgroundsLoading,
    backgroundsMessage,
    creating
}) => {
    const backgroundOptions = backgrounds.map(background => ({
        value: background.image,
        label: (
            <span style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8
            }}>
                <img
                    src={background.image}
                    alt=""
                    style={{
                        width: 44,
                        height: 28,
                        borderRadius: 4,
                        objectFit: 'cover'
                    }}
                />
                {background.name}
            </span>
        )
    }));

    return (
        <Modal
            title="Create Board"
            open={open}
            onOk={() => form.submit()}
            onCancel={onCancel}
            okText="Create"
            confirmLoading={creating}
            afterClose={() => form.resetFields()}
        >
            <Form
                form={form}
                layout="vertical"
                onFinish={onCreate}
            >
                <Form.Item
                    label="Board Name"
                    name="name"
                    rules={[
                        {
                            required: true,
                            whitespace: true,
                            message: 'Please enter a valid board name!'
                        }
                    ]}
                >
                    <Input placeholder="Enter board name" />
                </Form.Item>

                {backgroundsMessage && (
                    <Alert
                        type="warning"
                        showIcon
                        message={backgroundsMessage}
                        style={{ marginBottom: 16 }}
                    />
                )}

                <Form.Item
                    label="Board Background"
                    name="backgroundId"
                    rules={[
                        {
                            required: true,
                            message: 'Please select a board background!'
                        }
                    ]}
                >
                    <Select
                        placeholder="Choose a Trello background"
                        loading={backgroundsLoading}
                        disabled={
                            backgroundsLoading ||
                            backgrounds.length === 0
                        }
                        options={backgroundOptions}
                    />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default CreateBoardModal;
