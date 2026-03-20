/**
 * Calcula o Desconto Progressivo do INSS 2026
 * @param {number} salarioBruto 
 * @returns {number} Valor do desconto do INSS
 */
function calcularINSS(salarioBruto) {
    const tetoMaximo = 988.09; // Valor máximo de desconto
    let inss = 0;

    // Se bater o teto salarial, retorna direto o desconto máximo
    if (salarioBruto >= 8475.55) {
        return tetoMaximo;
    }

    // Faixa 1: Até R$ 1.621,00 (7,5%)
    if (salarioBruto <= 1621.00) {
        inss += salarioBruto * 0.075;
        return inss;
    } else {
        inss += 1621.00 * 0.075;
    }

    // Faixa 2: De R$ 1.621,01 até R$ 2.902,84 (9%)
    if (salarioBruto <= 2902.84) {
        inss += (salarioBruto - 1621.00) * 0.09;
        return inss;
    } else {
        inss += (2902.84 - 1621.00) * 0.09;
    }

    // Faixa 3: De R$ 2.902,85 até R$ 4.354,27 (12%)
    if (salarioBruto <= 4354.27) {
        inss += (salarioBruto - 2902.84) * 0.12;
        return inss;
    } else {
        inss += (4354.27 - 2902.84) * 0.12;
    }

    // Faixa 4: Acima de R$ 4.354,28 (14%)
    if (salarioBruto > 4354.27) {
        inss += (salarioBruto - 4354.27) * 0.14;
    }

    return inss > tetoMaximo ? tetoMaximo : inss; // Trava de segurança no teto
}

/**
 * Calcula o Imposto de Renda (IRRF)
 * @param {number} baseCalculo (Salário Bruto - INSS)
 * @returns {number} Valor do imposto
 */
function calcularIRRF(baseCalculo) {
    if (baseCalculo <= 5000.00) {
        return 0.00; // Isento
    } else {
        return (baseCalculo - 5000.00) * 0.275; // 27,5% sobre o excedente
    }
}

// Função utilitária para formatar números para a moeda Real (BRL)
function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function processaCalculo(event) {    
    if (event) event.preventDefault(); // evita o recarregamento da tela

    const inputSalario = document.getElementById('salarioBruto').value;
    const salarioBruto = parseFloat(inputSalario.replace(',', '.'));

    if (isNaN(salarioBruto) || salarioBruto <= 0) {
        alert('Por favor, informe um salário bruto válido!');
        return;
    }

    // Lógica principal
    const inss = calcularINSS(salarioBruto);
    const baseCalculo = salarioBruto - inss;
    const irrf = calcularIRRF(baseCalculo);
    const liquidoFinal = salarioBruto - inss - irrf;

    // Atualiza os inputs disabled com os valores formatados
    document.getElementById('descontoINSS').value = formatarMoeda(inss);
    document.getElementById('impostoRenda').value = formatarMoeda(irrf);

    // Preenche e exibe a div de resultado
    const divResultado = document.getElementById('resultado');
    document.getElementById('valorLiquido').innerText = formatarMoeda(liquidoFinal);
    
    // Desafio Extra: Feedback de isenção
    const msgIsencao = document.getElementById('msgIsencao');
    if (irrf === 0) {
        msgIsencao.innerText = "Você está isento de Imposto de Renda em 2026!";
    } else {
        msgIsencao.innerText = "";
    }

    divResultado.style.display = 'block'; 
}

// Evento para limpar tudo corretamente quando o botão 'Limpar Tudo' for clicado
document.getElementById('formHolerite').addEventListener('reset', () => {
    document.getElementById('resultado').style.display = 'none';
});