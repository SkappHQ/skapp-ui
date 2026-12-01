import React, { useState } from "react";

import {
  DraggableTableColumn,
  DraggableTableData,
} from "../components/draggableDeleteTableTypes";
import DraggableDeleteTable from "../DraggableDeleteTable";

export const CustomInputsExample = () => {
  const [data, setData] = useState<DraggableTableData[]>([
    {
      id: "1",
      name: "Item 1",
      quantity: 5,
      category: "electronics",
      description: "A sample item",
    },
    {
      id: "2",
      name: "Item 2",
      quantity: 10,
      category: "furniture",
      description: "Another sample item",
    },
    {
      id: "3",
      name: "Item 3",
      quantity: 3,
      category: "clothing",
      description: "Yet another sample item",
    },
  ]);

  const columns: DraggableTableColumn[] = [
    {
      key: "name",
      label: "Item Name",
      editable: true,
    },
    {
      key: "quantity",
      label: "Quantity",
      editable: true,
    },
    {
      key: "category",
      label: "Category",
      editable: true,
    },
    {
      key: "description",
      label: "Description",
      editable: true,
    },
  ];

  const handleCellChange = (rowId: string, columnKey: string, value: any) => {
    console.log(
      `Cell changed: Row ${rowId}, Column ${columnKey}, Value:`,
      value,
    );

    // Update data with new value
    const newData = data.map((item) => {
      if (item.id === rowId) {
        return {
          ...item,
          [columnKey]: value,
        };
      }
      return item;
    });

    setData(newData);
  };

  const handleReorder = (items: DraggableTableData[]) => {
    setData(items);
  };

  const handleDelete = (rowId: string) => {
    setData(data.filter((item) => item.id !== rowId));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>DraggableDeleteTable with Custom Input Fields</h2>
      <p>Click on a cell to edit its value with the appropriate input type</p>

      <DraggableDeleteTable
        data={data}
        columns={columns}
        onReorder={handleReorder}
        onCellChange={handleCellChange}
        onDelete={handleDelete}
        showDeleteIcon={true}
        roundBottomRow={true}
        headerTextAlign="left"
        dragAriaLabel="Drag row to reorder"
        deleteAriaLabel="Delete row"
        keyboardInstructions="Use arrow keys to move between cells. Press Enter to edit."
        dragInstructions="Drag and drop rows to reorder the table."
        reorderColumnLabel="Reorder"
        actionsColumnLabel="Actions"
      />
    </div>
  );
};
