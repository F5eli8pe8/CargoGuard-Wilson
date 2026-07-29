/**
 * Utility to generate a sample Bill of Lading (BL) PDF Blob for testing.
 */

export function createSampleBLFile(blNumber: string = 'BL-2026-001'): File {
  // Simple PDF content formatted as standard text/pdf stream
  const pdfHeader = `%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>
endobj
4 0 obj
<< /Length 280 >>
stream
BT
/F1 18 Tf
50 720 Td
(CargoGuard AI - Manifesto de Carga / Bill of Lading) Tj
/F1 12 Tf
0 -30 Td
(BL ID: ${blNumber}) Tj
0 -20 Td
(Data: 2026-07-29 | Operador: Terminal Portuario Wilson Sons) Tj
0 -30 Td
(Item 1: Maquinas Industriais - Qtd: 200 - Peso: 3200kg - Cont: WSCU1004521) Tj
0 -20 Td
(Item 2: Pecas de Reposicao - Qtd: 150 - Peso: 1800kg - Cont: TEMU8842109) Tj
0 -20 Td
(Item 3: Componentes Eletronicos - Qtd: 80 - Peso: 950kg - Cont: MSCU4412093) Tj
ET
endstream
endobj
5 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000246 00000 n 
0000000578 00000 n 
trailer
<< /Size 6 /Root 1 0 R >>
startxref
650
%%EOF`;

  const blob = new Blob([pdfHeader], { type: 'application/pdf' });
  const filename = `Manifesto_Carga_${blNumber.replace(/[^a-zA-Z0-9-]/g, '_')}.pdf`;
  return new File([blob], filename, { type: 'application/pdf', lastModified: Date.now() });
}
