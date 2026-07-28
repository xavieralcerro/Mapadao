function TreeView({ node }) {
    if (typeof node === "string") {
        return <span>{node}</span>;
    }

    if (Array.isArray(node)) {
        return (
            <ul>
                {node.map((child, i) => (
                    <li key={i}><TreeView node={child} /></li>
                ))}
            </ul>
        );
    }

    if (typeof node === "object" && node !== null) {
        return (
            <ul>
                {Object.entries(node).map(([key, value], i) => (
                    <li key={i}>
                        <strong>{key}:</strong> <TreeView node={value} />
                    </li>
                ))}
            </ul>
        );
    }

    return null;
}

export default TreeView;
