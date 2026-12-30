import { Button, Flex, Input } from 'antd';
import type { RefObject } from 'react';

interface AddCardFormProps {
  containerRef: RefObject<HTMLDivElement | null>;
  name: string;
  saving: boolean;
  onNameChange: (name: string) => void;
  onAdd: () => void;
  onCancel: () => void;
}

const AddCardForm = ({ containerRef, name, saving, onNameChange, onAdd, onCancel }: AddCardFormProps) => (
  <div ref={containerRef}>
    <Flex vertical gap={8}>
      <Input
        autoFocus
        placeholder="Enter a title..."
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
