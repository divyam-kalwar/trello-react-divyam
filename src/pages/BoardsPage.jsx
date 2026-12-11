import React from 'react';
import BoardCard from '../components/BoardCard';

import {
    Row,
    Layout,
    theme,
    Typography,
    Button,
    Input,
    Avatar,
    Space
} from 'antd';

import { AppstoreOutlined, SearchOutlined, UserOutlined } from '@ant-design/icons';

const { Header, Content } = Layout;

const BoardsPage = () => {
    const boards = [
        { id: 1, name: "test1", background: "red" },
        { id: 2, name: "test2", background: "blue" },
        { id: 3, name: "test3", background: "brown" }
    ];

    const handleBoardClick = (boardId) => {
        console.log("Selected board:", boardId);
    };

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
                                fontSize: 22,
                                color: 'darkgrey',
                                fontFamily: 'Arial',
                                position: 'relative',
                                top:'3px'
                            }}
                        >
                            My Boards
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
                </div>
            </Content>
        </Layout>
    );
};

export default BoardsPage;