// R = resitencia 
// I = corrente eletrica 



function calcular(resistencia, corrente){
    return (resistencia * corrente)


}


let resposta = document.getElementById('resposta')
let calcular = document.getElementById('calcular')

calcular.addEventListener('click', ()=>{

    
    let resistencia = Number (document.getElementById('resistencia').value)
    let corrente = Number(document.getElementById('corrente').value)
    let tensao = calcularTensao(resistencia, corrente)


    resposta.innerHTML = ``
    resposta.innerHTML += `a tensão será de ${tensao.toFixed(3)}v`
})