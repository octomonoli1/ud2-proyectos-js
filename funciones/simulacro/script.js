let coches = [];
let criterios = new Map();

criterios.set("marca",1);
criterios.set("modelo",1);
criterios.set("cilindrada",1);
criterios.set("potencia",1);
criterios.set("matricula",1);
criterios.set("precio",1);

inicializar_datos();
imprimir_tabla(coches);
