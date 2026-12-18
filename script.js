window.addEventListener("DOMContentLoaded", function () {
   
    function formatarMoeda(valor) {
        return valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    const cards = document.querySelectorAll(".moto-card");

    cards.forEach(function (card) {
        const precoBase = Number(card.getAttribute("data-preco"));
        const precoElemento = card.querySelector(".preco");

        if (precoBase > 0 && precoElemento) {
            const parcela12x = formatarMoeda(precoBase / 12);
            const infoParcela = document.createElement("p");
            infoParcela.textContent = "A partir de 12x de " + parcela12x;
            infoParcela.style.fontSize = "0.95em";
            infoParcela.style.color = "#134074";
            infoParcela.style.marginTop = "4px";
            precoElemento.insertAdjacentElement("afterend", infoParcela);
        }
    });


    const selectMoto = document.getElementById("select-moto");
    const inputKmDia = document.getElementById("km-dia");
    const inputParcelas = document.getElementById("parcelas");
    const btnCalcular = document.getElementById("btn-calcular");
    const resultadoBox = document.getElementById("resultado-simulador");

    
    const botoesInteresse = document.querySelectorAll(".btn-comprar");

    botoesInteresse.forEach(function (botao) {
        botao.addEventListener("click", function () {
            const modelo = botao.getAttribute("data-modelo");
            const valor = botao.getAttribute("data-valor");

            if (selectMoto && valor) {
                selectMoto.value = valor;
                calcularSimulacao();
                alert("Modelo selecionado no simulador: " + modelo);
            }
        });
    });

   
    function calcularSimulacao() {
        if (!selectMoto || !inputKmDia || !inputParcelas || !resultadoBox) return;

        const precoMoto = Number(selectMoto.value);
        const nomeMoto = selectMoto.options[selectMoto.selectedIndex].getAttribute("data-nome");
        const kmDia = Number(inputKmDia.value);
        let numParcelas = Number(inputParcelas.value);

        if (isNaN(kmDia) || kmDia <= 0) {
            resultadoBox.innerHTML = "<p><strong>Atenção:</strong> informe uma quantidade de km por dia maior que zero.</p>";
            return;
        }

        if (isNaN(numParcelas) || numParcelas < 1) {
            numParcelas = 1;
            inputParcelas.value = 1;
        } else if (numParcelas > 24) {
            numParcelas = 24;
            inputParcelas.value = 24;
        }

        const valorParcela = precoMoto / numParcelas;
        const kmMes = kmDia * 30;
        const custoEnergiaMes = kmMes * 0.04;
        const custoGasolinaMes = kmMes * (6.0 / 35);
        const economiaMensal = Math.max(0, custoGasolinaMes - custoEnergiaMes);
        const economiaAnual = economiaMensal * 12;

        resultadoBox.innerHTML =
            "<p><strong>Modelo escolhido:</strong> " + nomeMoto + " (" + formatarMoeda(precoMoto) + ")</p>" +
            "<p><strong>Parcelamento:</strong> " + numParcelas + "x de <strong>" + formatarMoeda(valorParcela) + "</strong></p>" +
            "<p><strong>Rodagem estimada:</strong> " + kmMes + " km/mês (" + kmDia + " km/dia)</p>" +
            "<p><strong>Gasto estimado com energia:</strong> " + formatarMoeda(custoEnergiaMes) + "/mês</p>" +
            "<p><strong>Economia estimada vs. gasolina:</strong> <mark>" + formatarMoeda(economiaMensal) + "/mês</mark> (" + formatarMoeda(economiaAnual) + "/ano)</p>";
    }

    if (btnCalcular) {
        btnCalcular.addEventListener("click", calcularSimulacao);
    }

  
    calcularSimulacao();
});
