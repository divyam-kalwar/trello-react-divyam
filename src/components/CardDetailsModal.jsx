import { useState } from 'react';
import {
    Modal,
    Flex,
    Typography,
    Button,
    Input,
    Checkbox,
    Progress
} from 'antd';
import { CheckSquareOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const CardDetailsModal = ({
    open,
    card,
    checklists,
    loading,
    onClose,
    onAddChecklist,
    onAddChecklistItem,
    onToggleChecklistItem,
    onDeleteChecklist
}) => {
    const [isAddingChecklist, setIsAddingChecklist] = useState(false);
    const [checklistName, setChecklistName] = useState('');
    const [addingItemChecklistId, setAddingItemChecklistId] = useState(null);
    const [checkItemName, setCheckItemName] = useState('');
    const [savingChecklistItem, setSavingChecklistItem] = useState(false);

    const resetAndClose = () => {
        setIsAddingChecklist(false);
        setChecklistName('');
        setAddingItemChecklistId(null);
        setCheckItemName('');
        onClose();
    };

    const handleAddChecklist = async () => {
        if (!checklistName.trim()) return;

        await onAddChecklist(checklistName.trim());
        setChecklistName('');
        setIsAddingChecklist(false);
    };

    const handleAddChecklistItem = async (checklistId) => {
        if (!checkItemName.trim()) return;

        setSavingChecklistItem(true);

        try {
            const created = await onAddChecklistItem(
                checklistId,
                checkItemName.trim()
            );

            if (created) {
                setCheckItemName('');
                setAddingItemChecklistId(null);
            }
        } finally {
            setSavingChecklistItem(false);
        }
    };

    return (
        <Modal
            open={open}
            onCancel={resetAndClose}
            footer={null}
            width={760}
            centered
            title={null}
            styles={{ body: { padding: 24 } }}
        >
            {card && (
                <Flex gap={32} align="flex-start">
                    <div style={{ flex: 1, minWidth: 0 }}>
                        <Title level={3} style={{ marginTop: 0 }}>
                            {card.name}
                        </Title>
                        <Text type="secondary">in list {card.listName}</Text>

                        {loading ? (
                            <Text type="secondary" style={{ display: 'block', marginTop: 24 }}>
                                Loading checklists...
                            </Text>
                        ) : (
                            checklists.map(checklist => {
                                const total = checklist.checkItems?.length || 0;
                                const completed = checklist.checkItems?.filter(
                                    item => item.state === 'complete'
                                ).length || 0;
                                const percentage = total
                                    ? Math.round((completed / total) * 100)
                                    : 0;

                                return (
                                    <div key={checklist.id} style={{ marginTop: 24 }}>
                                        <Flex align="center" gap={8}>
                                            <CheckSquareOutlined />
                                            <Title level={5} style={{ margin: 0, flex: 1 }}>
                                                {checklist.name}
                                            </Title>
                                            <Button
                                                size="small"
                                                onClick={() =>
                                                    onDeleteChecklist(checklist.id)
                                                }
                                            >
                                                Delete
                                            </Button>
                                        </Flex>

                                        <Flex align="center" style={{ marginTop: 8 }}>
                                            <Progress
                                                percent={percentage}
                                                size="small"
                                                showInfo={false}
                                                style={{ flex: 1, margin: 0 }}
                                            />
                                        </Flex>

                                        <Flex vertical gap={12} style={{ marginTop: 12 }}>
                                            {checklist.checkItems?.map(item => (
                                                <Checkbox
                                                    key={item.id}
                                                    checked={item.state === 'complete'}
                                                    onChange={event =>
                                                        onToggleChecklistItem(
                                                            item.id,
                                                            event.target.checked
                                                                ? 'complete'
                                                                : 'incomplete'
                                                        )
                                                    }
                                                >
                                                    {item.name}
                                                </Checkbox>
                                            ))}
                                        </Flex>

                                        {addingItemChecklistId === checklist.id ? (
                                            <Flex gap={8} style={{ marginTop: 12 }}>
                                                <Input
                                                    autoFocus
                                                    placeholder="Checklist item"
                                                    value={checkItemName}
                                                    onChange={event =>
                                                        setCheckItemName(event.target.value)
                                                    }
                                                    onPressEnter={() =>
                                                        handleAddChecklistItem(checklist.id)
                                                    }
                                                />
                                                <Button
                                                    type="primary"
                                                    loading={savingChecklistItem}
                                                    disabled={!checkItemName.trim()}
                                                    onClick={() =>
                                                        handleAddChecklistItem(checklist.id)
                                                    }
                                                >
                                                    Add
                                                </Button>
                                                <Button
                                                    disabled={savingChecklistItem}
                                                    onClick={() => {
                                                        setAddingItemChecklistId(null);
                                                        setCheckItemName('');
                                                    }}
                                                >
                                                    Cancel
                                                </Button>
                                            </Flex>
                                        ) : (
                                            <Button
                                                type="text"
                                                size="small"
                                                style={{ marginTop: 8, paddingLeft: 0 }}
                                                onClick={() => {
                                                    setAddingItemChecklistId(checklist.id);
                                                    setCheckItemName('');
                                                }}
                                            >
                                                Add an item
                                            </Button>
                                        )}
                                    </div>
                                );
                            })
                        )}
                    </div>

                    <div style={{ width: 180, flexShrink: 0 }}>
                        <Text strong type="secondary">ADD TO CARD</Text>
                        <div style={{ marginTop: 12 }}>
                            <Button
                                block
                                icon={<CheckSquareOutlined />}
                                onClick={() => setIsAddingChecklist(true)}
                            >
                                Checklist
                            </Button>
                        </div>

                        {isAddingChecklist && (
                            <Flex vertical gap={8} style={{ marginTop: 12 }}>
                                <Input
                                    autoFocus
                                    placeholder="Checklist title"
                                    value={checklistName}
                                    onChange={event =>
                                        setChecklistName(event.target.value)
                                    }
                                    onPressEnter={handleAddChecklist}
                                />
                                <Button
                                    type="primary"
                                    block
                                    disabled={!checklistName.trim()}
                                    onClick={handleAddChecklist}
                                >
                                    Add
                                </Button>
                                <Button
                                    block
                                    onClick={() => {
                                        setIsAddingChecklist(false);
                                        setChecklistName('');
                                    }}
                                >
                                    Cancel
                                </Button>
                            </Flex>
                        )}
                    </div>
                </Flex>
            )}
        </Modal>
    );
};

export default CardDetailsModal;
