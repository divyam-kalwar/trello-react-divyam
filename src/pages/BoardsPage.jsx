import BoardCard from '../components/BoardCard';
import { Row, Layout, theme, Typography, Button, Input, Space, Modal, Form, Select } from 'antd';
import { AppstoreOutlined, SearchOutlined, UserOutlined, PlusOutlined } from '@ant-design/icons';
import { data, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getBoards } from '../services/trelloService';

const { Header, Content } = Layout;

const BoardsPage = () => {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [form] = Form.useForm();

    const [boards, setBoards] = useState([]);

    const handleBoardClick = (boardId) => {
        navigate(`/home/${boardId}`);
    };

    const showModal = () => {
        setOpen(true);
      };

    const handleOk = () => {
        form.submit();
    };

    const handleCreateBoard = (values) => {
        const newBoard = {
            id: boards.length > 0
                ? Math.max(...boards.map(board => board.id)) + 1
                : 1,
            name: values.name,
            background: values.background
        };
    
        setBoards(prev => [...prev, newBoard]);
    
        form.resetFields();
        setOpen(false);
    };

    const handleCancel = () => {
        setOpen(false);
    };

    useEffect(() => {
        getBoards()
          .then((data) => setBoards(data))
          .then((data) => console.log(data))
          .catch((error) => console.error(error));
    }, []);

    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();

    return (
        <Layout>
            <Header className="trello-header">

                {/* Left section */}
                <div className="header-left">

                    <Button
                        type="text"
                        className="header-boards"
                        icon={<AppstoreOutlined style={{ fontSize: 22 }}/>}
                    >
                        <span style={{ lineHeight: '22px' }}>Boards</span>
                    </Button>

                    <Input
                        className="header-search"
                        suffix={<SearchOutlined />}
                        placeholder="Search..."
                    />

                </div>

                {/* Center section */}
                <div className="header-center">
                    <Typography.Title level={3}>
                        Trello
                    </Typography.Title>
                </div>

                {/* Right section */}
                <div className="header-right">

                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        className="header-icon"
                        onClick={showModal}
                    />
                </div>
            </Header>

            <Content>
                <div
                    style={{
                        background: colorBgContainer,
                        minHeight: 280,
                        padding: 24,
                        borderRadius: borderRadiusLG,
                    }}
                >   
                    <Space align="center" size={10} style={{ marginBottom: 20 }}>
                        <UserOutlined
                            style={{
                                fontSize: 22,
                                color: 'darkgrey'
                            }}
                        />

                        <Typography.Text
                            strong
                            style={{
                                fontSize: 18,
                                color: 'darkgrey',
                                position: 'relative',
                                top:'2px'
                            }}
                        >
                            Your Boards
                        </Typography.Text>
                    </Space>
                    
                    <Row gutter={[16, 16]}>
                        {boards.map((board) => (
                            <BoardCard
                                key={board.id}
                                board={board}
                                onClick={() => handleBoardClick(board.id)}
                            />
                        ))}                       
                    </Row>
                    <Modal
                        title="Create Board"
                        open={open}
                        onOk={handleOk}
                        onCancel={handleCancel}
                        okText="Create"
                    >
                        <Form
                            form={form}
                            layout="vertical"
                            onFinish={handleCreateBoard}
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
                                <Input style={{fontFamily: "Arial"}} placeholder="Enter board name" />
                            </Form.Item>

                            <Form.Item
                                label="Background Color"
                                name="background"
                                rules={[
                                    {
                                        required: true,
                                        message: 'Please select a background color!'
                                    }
                                ]}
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

                </div>
            </Content>
        </Layout>
    );
};

export default BoardsPage;