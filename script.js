function gerar(pdf = false, print = false) {
  // 1. Coletar e formatar a data
  const dataInput = document.getElementById('dataEmissao').value;
  if (dataInput) {
    const dataFormatada = dataInput.split('-').reverse().join('/');
    document.getElementById('r_data').textContent = dataFormatada;
  }

  // 2. Coletar as observações
  document.getElementById('r_obs').textContent = document.getElementById('obs').value;

  // 3. Processar os 8 itens e fazer os cálculos
  const tbody = document.getElementById('r_tbody');
  tbody.innerHTML = ''; 
  let totalGeral = 0;
  let itensPreenchidos = 0; // Variável para contar se tem algo preenchido

  for (let i = 1; i <= 8; i++) {
    const desc = document.getElementById(`desc${i}`).value;
    const stringQtd = document.getElementById(`qtd${i}`).value.replace(',', '.');
    const stringVal = document.getElementById(`val${i}`).value.replace(',', '.');
    
    const qtd = parseFloat(stringQtd) || 0;
    const val = parseFloat(stringVal) || 0;
    
    // Só adiciona a linha se tiver a Descrição OU a Quantidade OU o Valor
    if (desc.trim() !== '' || qtd > 0 || val > 0) {
      itensPreenchidos++; // Conta que achou um item
      const totalItem = qtd * val;
      totalGeral += totalItem; 

      const formataMoeda = (valor) => valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

      tbody.innerHTML += `
        <tr>
          <td>${i}</td>
          <td>${desc || '-'}</td>
          <td>${qtd}</td>
          <td>${formataMoeda(val)}</td>
          <td>${formataMoeda(totalItem)}</td>
        </tr>
      `;
    }
  }

  // Se o usuário não preencheu NENHUM item, mostra uma mensagem amigável na tabela
  if (itensPreenchidos === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; color: #718096; padding: 20px;">
          Nenhum item adicionado a este pedido.
        </td>
      </tr>
    `;
  }

  // 4. Inserir o Total Geral atualizado
  document.getElementById('r_totalGeral').textContent = totalGeral.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  // 5. Mostrar o relatório na tela
  const relatorio = document.getElementById('relatorio');
  relatorio.style.visibility = 'visible';
  relatorio.style.position = 'static';

  // 6. Funções de PDF e Impressão
  if (pdf) {
    const opt = {
      margin:       10,
      filename:     'Pedido_de_Compra.pdf',
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2 },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(relatorio).save();
  } 
  else if (print) {
    window.print();
  }
}