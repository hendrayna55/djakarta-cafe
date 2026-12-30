import { jsPDF } from "jspdf";
import { autoTable } from 'jspdf-autotable'
import * as XLSX from "xlsx";

export const exportToExcel = (filteredData, activeColumns) => {
    // Ambil kolom dan data yang sedang tampil
    const exportData = filteredData.map((row) => {
        const rowData = {};
        activeColumns.forEach((col) => {
            rowData[col.name] = col.selector ? col.selector(row) : "";
        });
        return rowData;
    });

    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Data");
    XLSX.writeFile(wb, "data_export.xlsx");
}

export const exportToPdf = (filteredData, activeColumns) => {
    const doc = new jsPDF({
        orientation: "landscape",
    });
    doc.text("Data Export", 14, 10);

    const tableData = filteredData.map((row) =>
        activeColumns.map((col) => col.selector ? col.selector(row) : "")
    );

    // Pastikan Anda menggunakan autoTable dengan benar
    autoTable(doc, {
        head: [activeColumns.map((col) => col.name)],
        body: tableData,
        styles: { fontSize: 8, halign: "center", valign: "middle" },
        headStyles: { fillColor: "#0c3f50", textColor: "#ffffff", fontStyle: "bold" },
    });

    doc.save("DataTable_Export.pdf");
};

export const handlePrintTable = (filteredData, activeColumns) => {
    const printContent = `
        <table border="1" cellspacing="0" cellpadding="4" style="width:100%;font-size:12px;border-collapse:collapse;">
            <thead style="background-color:#0c3f50;color:white;">
                <tr>${activeColumns.map(col => `<th>${col.name}</th>`).join("")}</tr>
            </thead>
            <tbody>
                ${filteredData.map(row => `
                <tr>${activeColumns.map(col => `<td>${col.selector ? col.selector(row) : ""}</td>`).join("")}</tr>
                `).join("")}
            </tbody>
        </table>
    `;
    const printWindow = window.open("", "_blank");
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
}