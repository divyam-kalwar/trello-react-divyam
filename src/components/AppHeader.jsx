import { Button, Flex, Input, Typography } from 'antd';
import { AppstoreOutlined, SearchOutlined, PlusOutlined } from '@ant-design/icons';

const headerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'relative',
    height: 55,
    padding: '0 24px',
    background: '#086AA5'
};

const AppHeader = ({ onBoardsClick, onCreateBoard }) => (
    <header style={headerStyle}>
        <Flex align="center" gap={10}>
            <Button
                className="header-boards"
                type="text"
                onClick={onBoardsClick}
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

        {onCreateBoard && (
            <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={onCreateBoard}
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
        )}
    </header>
);

export default AppHeader;
