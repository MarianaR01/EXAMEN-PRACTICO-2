const em1 = {
    nombre: "Mariana",
    primerApellido: "Ruiz",
    segundoApellido: "Giraldo",
    fechaAlta: "2021-06-12",
    salario: 25000,
    departamento: "IT",
    genero: "MUJER"
}

const em2 = {
    nombre: "Cristian",
    primerApellido: "Yusti",
    segundoApellido: "Diaz",
    fechaAlta: "2024-04-05",
    salario: 1800,
    departamento: "Marketing",
    genero: "HOMBRE"
}

const em3 = {
    nombre: "Yara",
    primerApellido: "Caceres",
    segundoApellido: "Badajoz",
    fechaAlta: "2023-10-24",
    salario: 2000,
    departamento: "Marketing",
    genero: "MUJER"
}

const em4 = {
    nombre: "Leonidas",
    primerApellido: "Giraldo",
    segundoApellido: "Noreña",
    fechaAlta: "2015-09-12",
    salario: 3400,
    departamento: "Gerencia",
    genero: "HOMBRE"
}

const em5 = {
    nombre: "Alondra",
    primerApellido: "De Los Santos",
    segundoApellido: "Perez",
    fechaAlta: "2020-11-29",
    salario: 2200,
    departamento: "Recursos Humanos",
    genero: "MUJER"
}

const empl = [em1, em2, em3, em4, em5];

// Calcular el salario medio
const salMedio = empl.reduce((sum, emp) => sum + emp.salario, 0) / empl.length;

// Mostrar empleados con salario superior a la media
console.log("Los empleados con un salario superior a la media son: ");
empl.forEach(emp => {
    if(emp.salario > salMedio){
        console.log(`${emp.nombre} ${emp.primerApellido} ${emp.segundoApellido} - Salario: $${emp.salario} - Departamento: ${emp.departamento}`);
    }
});

// Filtrar empleados del departamento de Marketing que fueron dados de alta después de 2020
const empMarketing = empl.filter(emp =>
    emp.departamento === "Marketing" && new Date(emp.fechaAlta).getFullYear() > 2020
);

console.log("\nLos empleados del departamento de Marketing dados de alta después del 2020 son: ");
empMarketing.forEach(emp => {
    console.log(`${emp.nombre} ${emp.primerApellido} ${emp.segundoApellido} - Fecha de Alta: ${emp.fechaAlta} - Salario: $${emp.salario}`);
});

// Filtrar mujeres con salario inferior a la media
const mujSalarioBj = empl.filter(emp =>
    emp.genero === "MUJER" && emp.salario < salMedio
);

console.log("\nLas empleadas con un salario inferior a la media son: ");
mujSalarioBj.forEach(emp => {
    console.log(`${emp.nombre} ${emp.primerApellido} ${emp.segundoApellido} - Salario: $${emp.salario} - Departamento: ${emp.departamento}`);
});