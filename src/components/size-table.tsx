type SizeRow = {
  size: string;
  width: string;
  length: string;
};

type SizeTableProps = {
  title: string;
  rows: SizeRow[];
};

export function SizeTable({ title, rows }: SizeTableProps) {
  return (
    <div>
      <p className="text-[10px] font-bold text-[#444] mb-3 uppercase tracking-wider underline underline-offset-4 decoration-[#222]">
        {title}
      </p>
      <table>
        <thead>
          <tr>
            <th>Размер</th>
            <th className="text-center">Ширина</th>
            <th className="text-center">Длина</th>
          </tr>
        </thead>
        <tbody className="text-[#888]">
          {rows.map((row) => (
            <tr key={row.size}>
              <td>{row.size}</td>
              <td className="text-center">{row.width}</td>
              <td className="text-center">{row.length}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
