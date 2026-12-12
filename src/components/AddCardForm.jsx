import { Button, Flex, Input } from 'antd';

const AddCardForm = ({ containerRef, name, saving, onNameChange, onAdd, onCancel }) => (
    <div ref={containerRef}>
        <Flex vertical gap={8}>
            <Input
                autoFocus
                placeholder="Enter a title or paste a link"
                value={name}
                onChange={(event) => onNameChange(event.target.value)}
                onPressEnter={onAdd}
            />
            <Flex align="center" gap={8}>
                <Button type="primary" loading={saving} onClick={onAdd}>
                    Add card
                </Button>
                <Button type="text" onClick={onCancel}>
                    Cancel
                </Button>
            </Flex>
        </Flex>
    </div>
);

export default AddCardForm;
