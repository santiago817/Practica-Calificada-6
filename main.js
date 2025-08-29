let saldo = 0,
  menu = 0;

while (menu !== 4) {
  menu = parseInt(
    prompt(
      "Banco Comafi\n1.Ingresar\n2.Retirar\n3.Consultar saldo\n4.Salir\nSeleccione:"
    )
  );
  if (menu === 1) {
    let ingreso = parseFloat(prompt("Monto a ingresar:"));
    saldo += ingreso;
    alert("has ingresado : " + ingreso + "$");
  } else if (menu === 2) {
    let retiro = parseFloat(prompt("Monto a retirar: "));
    if (retiro > saldo)
      alert("No puedes retirar mas de lo q tienes en tu Cuenta");
    else {
      saldo -= retiro;
      alert("has retirado : " + retiro + "$");
    }
  } else if (menu === 3) {
    alert("su saldo Actual es de : " + saldo + "$");
  } else if (menu !== 4) {
    alert("Opción inválida.");
  }
}
alert("Gracias por usar Banco Comafi.");
