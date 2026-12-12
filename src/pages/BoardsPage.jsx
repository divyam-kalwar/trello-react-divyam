
import BoardCard from '../components/BoardCard';

import {
    Row,
    Layout,
    theme,
    Typography,
    Button,
    Input,
    Space,
    Modal,
    Form,
    Select,
    Flex
} from 'antd';

import {
    AppstoreOutlined,
    SearchOutlined,
    UserOutlined,
    PlusOutlined
} from '@ant-design/icons';

import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getBoards } from '../services/trelloService';

const { Header, Content } = Layout;

const BoardsPage = () => {
    const navigate = useNavigate();

    const [boards, setBoards] = useState([]);
    const [open, setOpen] = useState(false);
    const [form] = Form.useForm();

    const {
        token: { colorBgContainer, borderRadiusLG }
    } = theme.useToken();

    // Fetch boards from Trello
    useEffect(() => {
        getBoards()
            .then(data => setBoards(data))
            .catch(error => console.error(error));
    }, []);

    // Create a local board
    const handleCreateBoard = (values) => {
        const newBoard = {
            id: Date.now(),
            name: values.name,
            background: values.background
        };

        setBoards(prev => [...prev, newBoard]);

        form.resetFields();
        setOpen(false);
    };

    return (
        <Layout>

            {/* Header */}
            <Header style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                position: 'relative',
                height: 55,
                padding: '0 24px',
                background: '#086AA5'
            }}>

                {/* Left section */}
                <Flex align="center" gap={10}>

                    <Button
                        className="header-boards"
                        type="text"
                        onClick={() => navigate('/home')}
                        style={{
                            height: 40,
                            padding: '0 12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            lineHeight: 1,
                            gap: 8,
                            color: 'white',
                            background: 'rgba(255,255,255,0.16)',
                            fontWeight: 600
                        }}
                    >
                        <Flex align="center" gap={8} style={{ lineHeight: 1 }}>
                            <AppstoreOutlined style={{ display: 'block', fontSize: 20 }} />
                            <span style={{ lineHeight: 1, transform: 'translateY(2px)' }}>Boards</span>
                        </Flex>
                    </Button>

                    <Input
                        className="header-search"
                        placeholder="Search..."
                        suffix={<SearchOutlined />}
                        style={{
                            width: 250,
                            height: 40,
                            background: 'rgba(255,255,255,0.16)',
                            color: 'white'
                        }}
                    />

                </Flex>

                {/* Center section */}
                <Typography.Title
                    level={3}
                    style={{
                        position: 'absolute',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        fontFamily: 'Great Vibes, cursive',
                        fontWeight: 600,
                        fontSize: 35,
                        color: 'white',
                        margin: 0
                    }}
                >
                    Trello
                </Typography.Title>

                {/* Right section */}
                <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={() => setOpen(true)}
                    style={{
                        height: 40,
                        width: 40,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        background: 'rgba(255,255,255,0.2)',
                        border: 0,
                        fontSize: 20
                    }}
                />

            </Header>

            {/* Page content */}
            <Content>
                <div style={{
                    background: colorBgContainer,
                    minHeight: 280,
                    padding: 24,
                    borderRadius: borderRadiusLG
                }}>

                    {/* Section heading */}
                    <Space
                        align="center"
                        size={10}
                        style={{ marginBottom: 20 }}
                    >
                        <UserOutlined style={{
                            fontSize: 22,
                            color: 'darkgrey'
                        }} />

                        <Typography.Text strong style={{
                            fontSize: 18,
                            color: 'darkgrey'
                        }}>
                            Your Boards
                        </Typography.Text>
                    </Space>

                    {/* Board cards */}
                    <Row gutter={[16, 16]}>
                        {boards.map(board => (
                            <BoardCard
                                key={board.id}
                                board={board}
                                onClick={() => navigate(`/home/${board.id}`)}
                            />
                        ))}
                    </Row>

                </div>
            </Content>

            {/* Create board modal */}
            <Modal
                title="Create Board"
                open={open}
                onOk={() => form.submit()}
                onCancel={() => setOpen(false)}
                okText="Create"
                afterClose={() => form.resetFields()}
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleCreateBoard}
                >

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
                            options={[
                                { label: 'Blue', value: '#1677ff' },
                                { label: 'Green', value: '#389e0d' },
                                { label: 'Red', value: '#cf1322' },
                                { label: 'Purple', value: '#722ed1' },
                                { label: 'Orange', value: '#d46b08' },
                                { label: 'Gray', value: '#595959' }
                            ]}
                        />
                    </Form.Item>

                </Form>
            </Modal>

        </Layout>
    );
};

export default BoardsPage;
