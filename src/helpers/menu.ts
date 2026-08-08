import input from "@inquirer/input";
import select from "@inquirer/select";

export const displayMenu = async () => {
  console.clear();
  console.log(" Selecciona una opción ");
  console.log("=======================");

  const answer = await select({
    message: "Selecciona una opción",
    choices: [
      {
        name: "1. Crear tarea",
        value: 1,
        description: "Crear una tarea nueva en el listado",
      },
      {
        name: "2. Ver tareas",
        value: 2,
        description: "Ver todas las tareas del listado",
      },
      {
        name: "3. Ver tareas terminadas",
        value: 3,
        description: "Ver todas las tareas completadas",
      },
      {
        name: "4. Ver tareas pendientes",
        value: 4,
        description: "Ver todas las tareas pendientes de terminar",
      },
      {
        name: "5. Completar tarea(s)",
        value: 5,
        description: "Cambia el estatus de las tarea(s) pendiente a completada",
      },
      {
        name: "6. Borrar tarea",
        value: 6,
        description: "Borra la tarea seleccionada",
      },
      {
        name: "0. Salir del programa",
        value: 0,
      },
    ],
  });

  return answer;
};

export const pausa = async () => await input({ message: "Presiona enter para continuar" });
