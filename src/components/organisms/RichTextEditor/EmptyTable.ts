import { Extension } from "@tiptap/core";
import { Node as ProseMirrorNode } from "@tiptap/pm/model";

const EmptyTable = Extension.create({
  name: "emptyTableExtension",

  addKeyboardShortcuts() {
    return {
      Backspace: ({ editor }) => {
        const { selection } = editor.state;
        const { $from, empty } = selection;

        // Only apply if the user has a simple cursor (no text highlighted)
        if (!empty) return false;

        let tableNode: ProseMirrorNode | null = null;

        // Check if the cursor is currently inside a table
        for (let depth = $from.depth; depth > 0; depth--) {
          const node = $from.node(depth);
          if (node.type.name === "table") {
            tableNode = node;
            break;
          }
        }

        // If the cursor is in an empty table, intercept Backspace and delete the whole table
        if (tableNode?.textContent.trim() === "") {
          return editor.commands.deleteTable();
        }

        return false; // Otherwise, let the default backspace behavior run
      },
    };
  },
});

export default EmptyTable;
