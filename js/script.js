const calcularArea=()=>{
    const radio = parseFloat(document.getElementById("radio").value);
    const hipotenusa = parseFloat(document.getElementById("hipotenusa").value);
    
    const resultado = document.getElementById("resultado");

    if (radio >= hipotenusa) {
        resultado.textContent = "El radio no puede ser mayor a la hipotenusa";
        return;
    } else if(radio <=0 || hipotenusa <= 0){
         resultado.textContent = "Los valores no puede ser iguales o inferiores a 0";
         return;
    }

    const areaCirculo = (Math.PI * radio**2)/2;
    console.log(`el área del círculo es ${areaCirculo}`);

    const catetoB = Math.sqrt(hipotenusa**2 - radio**2);
    console.log(`El valor del cateto B es: ${catetoB}`);

    const areaTriangulo = ((radio * catetoB)/2)*2;
    console.log(`El área total del triángulo es: ${areaTriangulo}`);

    const areaEstadio = areaCirculo + areaTriangulo;

    resultado.textContent = "El área del estadio es: "+areaEstadio
}


