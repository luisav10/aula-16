//Sorveteria Qcalor
let sabor = Number(prompt('Digite o código do sabor escolhido'))

//Condicional
// if(sabor === 1){
//     console.log('Chocolate')
// } else if(sabor === 2){
//     console.log('Morango')
// } else{
//     console.log('Código inválido')
// }

//Testando grandes condicionais com teste simples
switch (sabor) {
    case 1:
        console.log('Chocolate')
        break;
    case 2:
        console.log('Morango')
        break;
    case 3:
        console.log('Baunilha')
        break;
    case 4:
        console.log('Chocomenta')
        break;
    case 5:
        console.log('Goiaba')
        break;
    default:
        console.log('Código inválido')
        break;
}

//Vários case - um resultado
let dia = prompt('Que dia é hoje?')
switch (dia) {
    case 'segunda':
    case 'terça':
    case 'quarta':
    case 'quinta':
    case 'sexta':
        console.log('tem aula')
        break;
    case 'sabado':
    case 'domingo':
        console.log('não tem aula')
        break;
    default:
        console.log('dia inválido')
        break;
}