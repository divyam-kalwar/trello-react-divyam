
import {
    Layout,
    theme,
    Typography,
    Space,
    Form
} from 'antd';

import { UserOutlined } from '@ant-design/icons';

import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getBoards } from '../services/trelloService';
import AppHeader from '../components/AppHeader';
import BoardGrid from '../components/BoardGrid';
import CreateBoardModal from '../components/CreateBoardModal';

const { Content } = Layout;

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

            <AppHeader
                onBoardsClick={() => navigate('/home')}
                onCreateBoard={() => setOpen(true)}
            />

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

                    <BoardGrid
                        boards={boards}
                        onBoardClick={(boardId) => navigate(`/home/${boardId}`)}
                    />

                </div>
            </Content>

            <CreateBoardModal
                open={open}
                onCancel={() => setOpen(false)}
                form={form}
                onCreate={handleCreateBoard}
            />

        </Layout>
    );
};

export default BoardsPage;
