import styles from './insights.module.css';

/** Turns **bold** and [text](url) into elements; everything else stays plain text. */
function inline(text) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const bold = part.match(/^\*\*(.+)\*\*$/);
    if (bold) return <strong key={i}>{bold[1]}</strong>;
    const link = part.match(/^\[(.+)\]\((.+)\)$/);
    if (link) return <a key={i} href={link[2]}>{link[1]}</a>;
    return part;
  });
}

function Table({ head, rows }) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>{head.map((label) => <th key={label} scope="col">{label}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row[0]}>
            {row.map((cell, i) =>
              i === 0
                ? <th key={i} scope="row">{cell}</th>
                : <td key={i} data-label={head[i]}>{cell}</td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function ArticleBody({ blocks }) {
  return blocks.map((block, i) => {
    switch (block.type) {
      case 'h2':
        return <h2 key={i} className={styles.h2}>{block.text}</h2>;
      case 'p':
        return <p key={i} className={styles.p}>{inline(block.text)}</p>;
      case 'note':
        return <p key={i} className={styles.note}>{inline(block.text)}</p>;
      case 'ul':
        return <ul key={i} className={styles.ul}>{block.items.map((item) => <li key={item}>{inline(item)}</li>)}</ul>;
      case 'ol':
        return <ol key={i} className={styles.ol}>{block.items.map((item) => <li key={item}>{inline(item)}</li>)}</ol>;
      case 'table':
        return <Table key={i} head={block.head} rows={block.rows} />;
      default:
        throw new Error(`Unknown article block: ${block.type}`);
    }
  });
}
