import "./styles.css";
import { useState } from "react";

const initialData = [
  {
    id: 1,
    name: "src",
    type: "folder",
    children: [
      {
        id: 2,
        name: "android",
        type: "folder",
        children: [
          {
            id: 5,
            name: "android1",
            type: "file",
            children: [],
          },
          {
            id: 6,
            name: "android2",
            type: "file",
            children: [],
          },
        ],
      },
      {
        id: 3,
        name: "ios",
        type: "file",
        children: [],
      },
    ],
  },
  {
    id: 4,
    name: "readme",
    type: "file",
    children: [],
  },
];

function Component({ data, handleEditName, handleAdd }) {
  const isFolder = data.type === "folder";

  const [isChildVisible, setIsChildVisible] = useState(false);

  function handleClick() {
    setIsChildVisible((p) => !p);
  }

  return (
    <div className="structure">
      <div className="row" onClick={handleClick}>
        <span>{isFolder ? "📁" : "📄"}</span>

        <span onDoubleClick={() => handleEditName(data.id)}>{data.name}</span>

        {isFolder && <button onClick={() => handleAdd(data.id)}>Add</button>}
      </div>

      {isFolder && data.children.length > 0 && isChildVisible && (
        <div className="children">
          {data.children.map((item) => (
            <Component
              key={item.id}
              data={item}
              handleEditName={handleEditName}
              handleAdd={handleAdd}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [tree, setTree] = useState(initialData);

  function updateTree(nodes, id, newName) {
    return nodes.map((node) => {
      if (node.id === id) {
        return { ...node, name: newName };
      }

      if (node.type === "folder") {
        return {
          ...node,
          children: updateTree(node.children, id, newName),
        };
      }

      return node;
    });
  }

  function addNode(nodes, folderId, newObj) {
    return nodes.map((node) => {
      if (node.id === folderId) {
        return {
          ...node,
          children: [...node.children, newObj],
        };
      }

      if (node.type === "folder") {
        return {
          ...node,
          children: addNode(node.children, folderId, newObj),
        };
      }

      return node;
    });
  }

  function handleEditName(id) {
    const newName = prompt("Enter new name");

    if (!newName) return;

    setTree((prev) => updateTree(prev, id, newName));
  }

  function handleAdd(folderId) {
    const newName = prompt("Enter file/folder name");

    if (!newName) return;

    const type = prompt("Enter type: file or folder");

    if (!type) return;

    const newObj = {
      id: Date.now(),
      name: newName,
      type,
      children: [],
    };

    setTree((prev) => addNode(prev, folderId, newObj));
  }

  return (
    <div className="App">
      {tree.map((item) => (
        <Component
          key={item.id}
          data={item}
          handleEditName={handleEditName}
          handleAdd={handleAdd}
        />
      ))}
    </div>
  );
}
