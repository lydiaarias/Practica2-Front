Instalación y ejecución: 
    1. npm install 
    2. npm run dev

Esta práctica la he estructurado con los siguientes componentes: 
    - CountryCard: este componente recibe la información de la API y renderiza la tarjeta de cada uno de los países con la bandera, nombre y población. 
    - CountryList: aquí se gestiona el estado global de los países. Mediante el buscador se filtran los distintos paises. Además, hace que aparezcan de una manera ordenada. 
    - CountryDetail: es la página dinámica en la que se muestra toda la información del país que ha sido seleccionado. 
    - Buscador: es un input que filtra los resultados para que se muestren en tiempo real. 

He utilizado axios para poder realizar las peticiones a la API. 
La carga inicial de todos los países la he gestionado dentro de un useEffect para evitar que haya pantallas en blanco cuando se entra a la aplicación. 

El problema que me encontré es que al pinchar en cualquier país me mostraba un error requested 404. Revisando mi código me di cuenta que esto fue debido a que había puesto mal mi URL en el código. Una vez solucionado este problema me encontré con otro, el cual fue que cuando pinchaba en un país, se quedaba vcargando de manera infinita. Revisé el código y le pregunté a la IA pero no me dio ninguna solución. Al final encontré la solución con un amigo y resultaba que mi carpeta [id] tenía un nombre distinto al que tenía en el useEffect. Por lo que cambié "name" que estaba en el useEffect por "id".