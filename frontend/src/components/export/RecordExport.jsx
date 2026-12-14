import logo from "../../assets/images/logo_sig_zmt.png";
const clean = (value) =>
  value == null || value === ""
    ? "—"
    : Array.isArray(value)
      ? value.join("; ")
      : String(value);
const csvCell = (value) => {
  let v = clean(value);
  if (/^[\s]*[=+\-@\t\r]/.test(v)) v = "'" + v;
  return '"' + v.replace(/"/g, '""') + '"';
};
const escapeHtml = (value) =>
  clean(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
export default function RecordExport({ title, filename, rows }) {
  const downloadCsv = () => {
    const csv =
      "\ufeff" +
      [["Campo", "Detalle"], ...rows.map((r) => [r.label, clean(r.value)])]
        .map((row) => row.map(csvCell).join(","))
        .join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = (filename || "sig-zmt-detalle") + ".csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const savePdf = () => {
    const popup = window.open("", "_blank");
    if (!popup) return;
    const body = rows
      .map(
        (r) =>
          `<tr><th>${escapeHtml(r.label)}</th><td>${escapeHtml(r.value)}</td></tr>`,
      )
      .join("");
    popup.document.open();
    popup.document.write(
      `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title><style>body{font:14px Arial,sans-serif;color:#243746;margin:36px}header{display:flex;align-items:center;gap:20px;border-bottom:3px solid #187b89;padding-bottom:16px}img{width:230px;max-height:85px;object-fit:contain}h1{font-size:22px;margin:0}p{color:#64748b;font-size:12px}table{width:100%;border-collapse:collapse;margin-top:24px}th,td{text-align:left;vertical-align:top;padding:10px;border-bottom:1px solid #d9e2e8;white-space:pre-wrap;overflow-wrap:anywhere}th{width:30%;color:#103b49}@media print{body{margin:18mm}}</style></head><body><header><img src="${logo}" alt="SIG-ZMT"><div><h1>${escapeHtml(title)}</h1><p>Prototipo académico · Puntarenas, Costa Rica</p><p>Generado: ${escapeHtml(new Date().toLocaleString("es-CR"))}</p></div></header><table>${body}</table><p>Documento de referencia generado por SIG-ZMT. No constituye una certificación ni una resolución oficial.</p><script>window.onload=()=>{window.focus();window.print();};</script></body></html>`,
    );
    popup.document.close();
  };
  return (
    <div className="sig-no-print flex flex-wrap gap-2">
      <button
        type="button"
        onClick={downloadCsv}
        className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-turquesa px-4 py-2.5 font-semibold text-white hover:bg-petroleo"
      >
        Descargar CSV
      </button>
      <button
        type="button"
        onClick={savePdf}
        className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-turquesa px-4 py-2.5 font-semibold text-white hover:bg-petroleo"
      >
        Guardar PDF
      </button>
    </div>
  );
}
