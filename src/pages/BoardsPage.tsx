import { Helmet } from 'react-helmet-async';
import {
  Layout,
  theme,
  Typography,
  Space,
  Form,
  message,
} from 'antd';

import { UserOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setBoards, addBoard, removeBoard } from '../features/boardsSlice';

import {
  createBoard,
  deleteBoard,
  getBoards,
  getBoardBackgrounds,
} from '../services';

import AppHeader from '../components/AppHeader';
import BoardGrid from '../components/BoardGrid';
import CreateBoardModal from '../components/CreateBoardModal';
import type { Board } from '../types/board';
import type { BoardBackground } from '../data/boardBackgrounds';
import type { AppDispatch, RootState } from '../app/store';
import axios from 'axios';

const { Content } = Layout;

const BoardsPage = () => {
  const navigate = useNavigate();

  const dispatch = useDispatch<AppDispatch>();
  const boards = useSelector((state: RootState) => state.boardsSlice.boards);
  const [backgrounds, setBackgrounds] = useState<BoardBackground[]>([]);
  const [backgroundsLoading, setBackgroundsLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [deletingBoardId, setDeletingBoardId] = useState<string | null>(null);
  const [searchValue, setSearchValue] = useState('');
  const [open, setOpen] = useState(false);

  const [form] = Form.useForm<{ name: string; backgroundId: string }>();

  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  // Fetch boards and local background choices
  useEffect(() => {
    let isCurrent = true;

    const loadData = async () => {
      try {
        const [boardData, backgroundData] = await Promise.all([
          getBoards(),
          Promise.resolve(getBoardBackgrounds()),
        ]);

        if (isCurrent) {
          dispatch(setBoards(boardData));
          setBackgrounds(backgroundData);
        }
      } catch (error) {
        message.error(error instanceof Error ? error.message : 'Failed to load data');
        message.error('Could not load boards.');
      } finally {
        if (isCurrent) {
          setBackgroundsLoading(false);
        }
      }
    };

    loadData();

    return () => {
      isCurrent = false;
    };
  }, [dispatch]);

  // Create board
  const handleCreateBoard = async (values: { name: string; backgroundId: string }) => {
    setCreating(true);

    try {
      const newBoard = await createBoard(
        values.name.trim(),
        values.backgroundId,
      );

      dispatch(addBoard(newBoard));
      setOpen(false);

      message.success('Board created successfully!');
    } catch (error) {
      message.error('Failed to create board');

      message.error(
        axios.isAxiosError(error)
          ? error.response?.data?.message || error.message
          : error instanceof Error
            ? error.message
            : 'Could not create board.',
      );
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteBoard = async (boardId: string) => {
    setDeletingBoardId(boardId);

    try {
      await deleteBoard(boardId);
      dispatch(removeBoard(boardId));
      message.success('Board deleted successfully.');
    } catch (error) {
      message.error('Failed to delete board');
      message.error(
        axios.isAxiosError(error)
          ? error.response?.data?.message || error.message
          : error instanceof Error
            ? error.message
            : 'Could not delete board.',
      );
    } finally {
      setDeletingBoardId(null);
    }
  };

  // Search boards
  const normalizedSearch = searchValue.trim().toLowerCase();

  const filteredBoards = boards.filter(board =>
    board.name.toLowerCase().includes(normalizedSearch),
  );

  return (
    <Layout>
      <Helmet>
        <title>Trello - Home</title>
      </Helmet>

      <AppHeader
        onBoardsClick={() => navigate('/home')}
        onCreateBoard={() => setOpen(true)}
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />

      <Content>
        <div
          style={{
            background: colorBgContainer,
            minHeight: 280,
            padding: 24,
            borderRadius: borderRadiusLG,
          }}
        >
          <Space
            align="center"
            size={10}
            style={{ marginBottom: 20 }}
          >
            <UserOutlined
              style={{
                fontSize: 22,
                color: 'darkgrey',
              }}
            />

            <Typography.Text
              strong
              style={{
                fontSize: 18,
                color: 'darkgrey',
              }}
            >
              Your Boards
            </Typography.Text>
          </Space>

          <BoardGrid
            boards={filteredBoards}
            onBoardClick={boardId =>
              navigate(`/home/${boardId}`)
            }
            onBoardDelete={handleDeleteBoard}
            deletingBoardId={deletingBoardId}
          />
        </div>
      </Content>

      <CreateBoardModal
        open={open}
        onCancel={() => setOpen(false)}
        form={form}
        onCreate={handleCreateBoard}
        backgrounds={backgrounds}
        backgroundsLoading={backgroundsLoading}
        backgroundsMessage=""
        creating={creating}
      />
    </Layout>
  );
};

export default BoardsPage;
