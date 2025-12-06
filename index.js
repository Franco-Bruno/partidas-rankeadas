console.log('Calculadora de Partidas Rankeadas...\n');

function partidas(vitorias, derrotas){
    let saldo = vitorias - derrotas
    return saldo;
}

let saldoRankeado = partidas(103, 1);


switch (true){
    case saldoRankeado >= 1 && saldoRankeado <= 10:
        console.log('O Herói tem saldo de ' + saldoRankeado + ' vitórias e está no nível de Ferro.');
        break;
    case saldoRankeado >= 11 && saldoRankeado <= 20:
        console.log('O Herói tem saldo de ' + saldoRankeado + ' vitórias e está no nível de Bronze.');
        break;
    case saldoRankeado >= 21 && saldoRankeado <= 50:
        console.log('O Herói tem saldo de ' + saldoRankeado + ' vitórias e está no nível de Prata.');
        break;
    case saldoRankeado >= 51 && saldoRankeado <= 80:
        console.log('O Herói tem saldo de ' + saldoRankeado + ' vitórias e está no nível de Ouro.');
        break;
    case saldoRankeado >= 81 && saldoRankeado <= 90:
        console.log('O Herói tem saldo de ' + saldoRankeado + ' vitórias e está no nível de Diamante.');
        break;
    case saldoRankeado >= 91 && saldoRankeado <= 100:
        console.log('O Herói tem saldo de ' + saldoRankeado + ' vitórias e está no nível de Lendário.');
        break;
    case saldoRankeado >= 101:
        console.log('O Herói tem saldo de ' + saldoRankeado + ' vitórias e está no nível de Imortal.');
        break;
    default:
        console.log('Sem Rank.');
        break;
}

