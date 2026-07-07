function copiarDatos() {

    const datos = `Nombre: Angelo Flores Bugueño
Banco: Tenpo
Tipo de cuenta: Cuenta Vista
Número de cuenta: 111118399575
RUT: 18.399.575-8`;

    navigator.clipboard.writeText(datos).then(() => {

        const mensaje = document.getElementById("mensaje");

        mensaje.textContent = "✅ Datos copiados correctamente";

        setTimeout(() => {

            mensaje.textContent = "";

        }, 2500);

    }).catch(() => {

        alert("No fue posible copiar los datos.");

    });

}