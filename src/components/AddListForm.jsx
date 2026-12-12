import { Button, Card, Flex, Input } from 'antd';

const AddListForm = ({
    containerRef,
    isAdding,
    name,
    saving,
    onNameChange,
    onAdd,
    onStartAdding,
    onCancel
}) => (
    isAdding ? (
        <Card
            ref={containerRef}
            variant="borderless"
            style={{ flex: '0 0 280px', background: '#f1f2f4', borderRadius: 10 }}
            styles={{ body: { padding: 14 } }}
        >
            <Flex vertical gap={10}>
                <Input
                    autoFocus
                    placeholder="Enter list title..."
                    value={name}
                    onChange={(event) => onNameChange(event.target.value)}
                    onPressEnter={onAdd}
                />
                <Flex align="center" gap={8}>
                    <Button type="primary" loading={saving} onClick={onAdd}>
                        Add list
                    </Button>
                    <Button type="text" onClick={onCancel}>
                        Cancel
                    </Button>
                </Flex>
            </Flex>
        </Card>
    ) : (
        <Card
            variant="borderless"
            hoverable
            onClick={onStartAdding}
            style={{
                flex: '0 0 280px',
                background: 'rgba(255,255,255,0.85)',
                borderRadius: 10,
                cursor: 'pointer'
            }}
            styles={{ body: { padding: 14 } }}
        >
            <Flex align="center" gap={8}>
                <span style={{ fontSize: 16 }}>+</span>
                <span>Add another list</span>
            </Flex>
        </Card>
    )
);

export default AddListForm;
