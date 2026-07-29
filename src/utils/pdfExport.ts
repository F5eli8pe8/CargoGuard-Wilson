import { WebhookResponse } from '../types';

export function exportAuditToPrint(data: WebhookResponse, fileName: string) {
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Por favor, permita pop-ups para exportar o relatório.');
    return;
  }

  const total = data.itens.length;
  const okCount = data.itens.filter(i => i.status === 'OK').length;
  const divCount = data.itens.filter(i => i.status === 'DIVERGÊNCIA').length;
  const unregCount = data.itens.filter(i => i.status === 'NÃO CADASTRADO').length;

  const isApproved = divCount === 0 && unregCount === 0;

  const html = `
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <title>Relatório de Conferência - ${data.bl}</title>
      <style>
        body { font-family: 'Segoe UI', system-ui, -apple-system, sans-serif; color: #1e293b; padding: 30px; line-height: 1.5; }
        .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0284c7; padding-bottom: 15px; margin-bottom: 25px; }
        .logo { font-size: 24px; font-weight: bold; color: #0f172a; }
        .logo span { color: #0284c7; }
        .badge { padding: 6px 12px; border-radius: 6px; font-weight: bold; font-size: 14px; display: inline-block; }
        .badge-approved { background-color: #dcfce7; color: #15803d; border: 1px solid #86efac; }
        .badge-warning { background-color: #fee2e2; color: #b91c1c; border: 1px solid #fca5a5; }
        .meta-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; margin-bottom: 25px; background: #f8fafc; padding: 15px; border-radius: 8px; border: 1px solid #e2e8f0; }
        .meta-item { display: flex; flex-direction: column; }
        .meta-label { font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: 600; margin-bottom: 4px; }
        .meta-value { font-size: 16px; font-weight: 700; color: #0f172a; }
        table { width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 13px; }
        th { background-color: #f1f5f9; text-align: left; padding: 10px; font-weight: 600; color: #475569; border-bottom: 2px solid #cbd5e1; }
        td { padding: 10px; border-bottom: 1px solid #e2e8f0; }
        tr.status-ok { background-color: #f8fafc; }
        tr.status-divergent { background-color: #fff1f2; }
        tr.status-unregistered { background-color: #fefce8; }
        .diff-tag { color: #dc2626; font-weight: bold; font-size: 11px; background: #fee2e2; padding: 2px 5px; border-radius: 4px; margin-left: 4px; }
        .status-badge { font-weight: bold; font-size: 11px; padding: 3px 8px; border-radius: 12px; text-transform: uppercase; }
        .status-badge-ok { background: #dcfce7; color: #166534; }
        .status-badge-div { background: #fee2e2; color: #991b1b; }
        .status-badge-unreg { background: #fef08a; color: #854d0e; }
        .footer { margin-top: 40px; border-top: 1px solid #e2e8f0; pt-2; text-align: center; font-size: 12px; color: #94a3b8; padding-top: 15px; }
      </style>
    </head>
    <body>
      <div class="header">
        <div>
          <div class="logo">CargoGuard <span>AI</span></div>
          <div style="font-size: 13px; color: #64748b; margin-top: 4px;">Relatório de Auditoria de Manifesto de Carga</div>
        </div>
        <div>
          <span class="badge ${isApproved ? 'badge-approved' : 'badge-warning'}">
            ${isApproved ? '🟢 CONFERÊNCIA APROVADA' : '🔴 DIVERGÊNCIAS ENCONTRADAS'}
          </span>
        </div>
      </div>

      <div class="meta-grid">
        <div class="meta-item">
          <span class="meta-label">Número do BL</span>
          <span class="meta-value">${data.bl}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Arquivo Analisado</span>
          <span class="meta-value">${fileName}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Data da Auditoria</span>
          <span class="meta-value">${new Date().toLocaleString('pt-BR')}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Resumo dos Itens</span>
          <span class="meta-value">${okCount}/${total} Conformes</span>
        </div>
      </div>

      <h3 style="margin-bottom: 10px; color: #0f172a;">Detalhamento da Conferência de Carga</h3>
      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>Descrição</th>
            <th>Qtd. (Manifesto vs Base)</th>
            <th>Peso (Manifesto vs Base)</th>
            <th>Contêiner (Manifesto vs Base)</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${data.itens.map(item => {
            const isQtdDiff = item.quantidade_manifesto !== item.quantidade_base;
            const isPesoDiff = item.peso_manifesto !== item.peso_base;
            const isContDiff = item.conteiner_manifesto !== item.conteiner_base;
            
            let rowClass = 'status-ok';
            let badgeClass = 'status-badge-ok';
            if (item.status === 'DIVERGÊNCIA') {
              rowClass = 'status-divergent';
              badgeClass = 'status-badge-div';
            } else if (item.status === 'NÃO CADASTRADO') {
              rowClass = 'status-unregistered';
              badgeClass = 'status-badge-unreg';
            }

            return `
              <tr class="${rowClass}">
                <td><strong>#${item.item_nr}</strong></td>
                <td>${item.descricao}</td>
                <td>
                  ${item.quantidade_manifesto} / ${item.quantidade_base}
                  ${isQtdDiff ? `<span class="diff-tag">Divergente</span>` : ''}
                </td>
                <td>
                  ${item.peso_manifesto} kg / ${item.peso_base} kg
                  ${isPesoDiff ? `<span class="diff-tag">Divergente</span>` : ''}
                </td>
                <td>
                  ${item.conteiner_manifesto || 'N/A'} vs ${item.conteiner_base || 'N/A'}
                  ${isContDiff ? `<span class="diff-tag">Incompatível</span>` : ''}
                </td>
                <td>
                  <span class="status-badge ${badgeClass}">${item.status}</span>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>

      <div style="margin-top: 25px; padding: 15px; background: #f1f5f9; border-radius: 6px; font-size: 12px; color: #475569;">
        <strong>Nota Operacional:</strong> Este relatório foi gerado automaticamente via inteligência artificial CargoGuard AI. Em caso de divergências apontadas, verifique obrigatoriamente o documento físico original antes da liberação operacional.
      </div>

      <div class="footer">
        CargoGuard AI © ${new Date().getFullYear()} — Sistema de Conferência Automatizada de Manifestos de Carga
      </div>

      <script>
        window.onload = function() { window.print(); }
      </script>
    </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
}
